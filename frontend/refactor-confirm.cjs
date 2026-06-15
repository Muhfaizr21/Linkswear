const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else if (file.endsWith('.jsx') || file.endsWith('.js')) { 
            results.push(file);
        }
    });
    return results;
}

const files = walk('./src');
let modifiedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (!content.includes('confirm(') && !content.includes('window.confirm(')) return;

    try {
        const ast = parser.parse(content, {
            sourceType: 'module',
            plugins: ['jsx']
        });

        let modified = false;

        traverse(ast, {
            CallExpression(p) {
                const callee = p.node.callee;
                let isConfirm = false;
                
                if (t.isIdentifier(callee, { name: 'confirm' })) {
                    isConfirm = true;
                } else if (
                    t.isMemberExpression(callee) &&
                    t.isIdentifier(callee.object, { name: 'window' }) &&
                    t.isIdentifier(callee.property, { name: 'confirm' })
                ) {
                    isConfirm = true;
                }

                if (isConfirm) {
                    // Check if already awaited
                    if (t.isAwaitExpression(p.parent)) return;

                    // Replace with window.appConfirm
                    p.node.callee = t.memberExpression(
                        t.identifier('window'),
                        t.identifier('appConfirm')
                    );

                    // Wrap in await
                    p.replaceWith(t.awaitExpression(p.node));
                    
                    // Find closest function and make it async
                    const fnPath = p.getFunctionParent();
                    if (fnPath && !fnPath.node.async) {
                        fnPath.node.async = true;
                    }

                    modified = true;
                }
            }
        });

        if (modified) {
            const output = generate(ast, {
                retainLines: false, // retainLines can sometimes cause formatting issues with wrap await
            }, content);
            fs.writeFileSync(file, output.code, 'utf8');
            console.log(`Modified ${file}`);
            modifiedCount++;
        }
    } catch (e) {
        console.error(`Error processing ${file}: ${e.message}`);
    }
});

console.log(`Finished. Modified ${modifiedCount} files.`);
