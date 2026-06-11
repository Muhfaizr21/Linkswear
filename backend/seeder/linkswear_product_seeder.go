package seeder

import (
	"linkswear/backend/models"
	"fmt"
	"strings"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

func SeedLinkswearProducts(db *gorm.DB) {
	fmt.Println("🛍️ Seeding Linkswear Products...")

	// 1. Get Categories & Supplier Mapping
	var cats []models.Category
	db.Find(&cats)

	var supplier models.Supplier
	db.First(&supplier)
	supplierID := supplier.ID
	if supplierID == "" {
		supplierID = uuid.New().String() // Fallback if no supplier exists yet
	}

	catMap := make(map[string]string)
	for _, c := range cats {
		catMap[c.Name] = c.Name
	}

	// Ensure our specific categories exist
	requiredCats := []string{"T-Shirt", "Jacket", "Pants", "Accessories"}
	for _, c := range requiredCats {
		if _, ok := catMap[c]; !ok {
			slug := strings.ToLower(strings.ReplaceAll(c, " ", "-"))
			newCat := models.Category{Name: c, Slug: slug}
			db.Create(&newCat)
			catMap[c] = c
		}
	}

	// 2. Define Products
	products := []models.Product{
		{
			Name:        "Linkswear Premium Basic T-Shirt",
			Slug:        "linkswear-premium-basic-tshirt",
			SKU:         "LNK-TSH-001",
			Description: "✨ T-Shirt basic premium dari Linkswear. Dibuat dengan bahan katun 100% yang lembut, menyerap keringat, dan nyaman digunakan sehari-hari. Potongan regular fit yang cocok untuk segala bentuk tubuh pria.",
			Price:       129000,
			COGS:        65000,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Classic Denim Jacket",
			Slug:        "linkswear-classic-denim-jacket",
			SKU:         "LNK-JKT-001",
			Description: "🛡️ Jaket denim klasik dari Linkswear. Menggunakan bahan denim berkualitas tinggi (14oz) yang tahan lama. Dilengkapi dengan kancing eksklusif dan jahitan yang kuat.",
			Price:       349000,
			COGS:        180000,
			Category:    "Jacket",
			Brand:       "Linkswear",
			Image:       "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ebd?w=300&h=300&fit=crop",
			Stock:       1000,
			Weight:      800,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Chino Pants Khaki",
			Slug:        "linkswear-chino-pants-khaki",
			SKU:         "LNK-PNT-001",
			Description: "👖 Celana chino khaki yang nyaman dan stylish. Bahan cotton twill yang stretch memberikan keleluasaan bergerak. Cocok untuk acara kasual maupun semi-formal.",
			Price:       249000,
			COGS:        120000,
			Category:    "Pants",
			Brand:       "Linkswear",
			Image:       "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=300&fit=crop",
			Stock:       1000,
			Weight:      400,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Urban Bomber Jacket",
			Slug:        "linkswear-urban-bomber",
			SKU:         "LNK-JKT-002",
			Description: "🚀 Jaket bomber bergaya urban untuk tampilan yang lebih berani. Tahan angin dan air (water resistant), dengan saku dalam yang fungsional.",
			Price:       299000,
			COGS:        150000,
			Category:    "Jacket",
			Brand:       "Linkswear",
			Image:       "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=300&fit=crop",
			Stock:       1000,
			Weight:      600,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Minimalist Leather Belt",
			Slug:        "linkswear-minimalist-leather-belt",
			SKU:         "LNK-ACC-001",
			Description: "🧵 Ikat pinggang kulit asli dengan desain minimalis dan elegan. Buckle premium yang tahan karat dan awet.",
			Price:       159000,
			COGS:        80000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300&h=300&fit=crop",
			Stock:       1000,
			Weight:      150,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
	}

	for _, p := range products {
		var existing models.Product
		db.Where("sku = ?", p.SKU).First(&existing)

		if existing.ID == "" {
			p.ID = uuid.New().String()
			db.Create(&p)
			existing = p
		} else {
			db.Model(&existing).Updates(map[string]interface{}{
				"name":  p.Name,
				"slug":  p.Slug,
				"image": p.Image,
				"cogs":  p.COGS,
				"price": p.Price,
			})
		}

		// Create Standard Variant
		var v models.ProductVariant
		db.Where("product_id = ? AND name = ?", existing.ID, "Standard").First(&v)
		if v.ID == "" {
			v = models.ProductVariant{
				ID:        uuid.New().String(),
				ProductID: existing.ID,
				Name:      "Standard",
				SKU:       existing.SKU + "-STD",
				Price:     existing.Price,
				COGS:      existing.COGS,
				Stock:     1000,
			}
			db.Create(&v)
		} else {
			db.Model(&v).Updates(map[string]interface{}{
				"price": existing.Price,
				"cogs":  existing.COGS,
			})
		}

		// Ensure Inventory for Pusat (Base Product - Set to 0 if variants exist)
		db.Where(models.Inventory{MerchantID: models.PusatID, ProductID: existing.ID, ProductVariantID: nil}).
			Assign(models.Inventory{Stock: 0}).
			FirstOrCreate(&models.Inventory{})

		// Ensure Inventory for Pusat (Standard Variant - Set to 1000)
		db.Where(models.Inventory{MerchantID: models.PusatID, ProductID: existing.ID, ProductVariantID: &v.ID}).
			Assign(models.Inventory{Stock: 1000}).
			FirstOrCreate(&models.Inventory{})

		// Ensure Inventory for other merchants
		var merchants []models.Merchant
		if err := db.Where("id != ?", models.PusatID).Find(&merchants).Error; err == nil {
			for _, m := range merchants {
				db.Where(models.Inventory{MerchantID: m.ID, ProductID: existing.ID, ProductVariantID: nil}).
					Assign(models.Inventory{Stock: 0}).
					FirstOrCreate(&models.Inventory{})

				db.Where(models.Inventory{MerchantID: m.ID, ProductID: existing.ID, ProductVariantID: &v.ID}).
					Assign(models.Inventory{Stock: 1000}).
					FirstOrCreate(&models.Inventory{})
			}
		}
	}

	fmt.Println("✅ Linkswear Products Seeded Successfully!")
}
