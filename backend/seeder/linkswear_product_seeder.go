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
			Name:        "LINKSWEAR Topi Jaring Pria Trucker Hat Jaring Pria Dewasa Black Orange LTTCRBOA089",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-001",
			Description: "LINKSWEAR Topi Jaring Pria Trucker Hat Jaring Pria Dewasa Black Orange LTTCRBOA089",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/a1f849b14dcb859e532580a0d215bf31.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Classic Leather Men's Wallet - Brown Black Folding Leather Wallet for Men Ldp004",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-002",
			Description: "Linkswear Classic Leather Men's Wallet - Brown Black Folding Leather Wallet for Men Ldp004",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/f2f2c5436d01711e88814a1824d761cd.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "LINKSWEAR Topi Jaring Trucker Bordir Premium Distro Unisex 100",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-003",
			Description: "LINKSWEAR Topi Jaring Trucker Bordir Premium Distro Unisex 100",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/20511463a1fa4cd5f82bf8e13669c64c.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Topi trucker pria LINKSWEAR marun putih navy hat",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-004",
			Description: "Topi trucker pria LINKSWEAR marun putih navy hat",
			Price:       92500,
			COGS:        55500,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S53968e8393514ea8a6fc2ea915d12d8b6.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Kaos Hitam FUBAXS Basic Distro Pria Wanita Unisex",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-005",
			Description: "Kaos Hitam FUBAXS Basic Distro Pria Wanita Unisex",
			Price:       76500,
			COGS:        45900,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/578f2f4742eacdad4688b428e0f370f0.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "CARRYUS FULL BLACK BORDIL PUTIH Trucker",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-006",
			Description: "CARRYUS FULL BLACK BORDIL PUTIH Trucker",
			Price:       78500,
			COGS:        47100,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/Sf304c423ff774486aaf4de120094a8cbI.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "LINKSWEAR Topi Jaring Pria Trucker Hat Jaring Pria Dewasa Tosca Black LTTTSBCA090",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-007",
			Description: "LINKSWEAR Topi Jaring Pria Trucker Hat Jaring Pria Dewasa Tosca Black LTTTSBCA090",
			Price:       113400,
			COGS:        68040,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/fad5e41fda7681916c8c5549a18eb031.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Men's Mesh Hat Trucker Hat Character Emblem Black Orange Ltt155",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-008",
			Description: "Linkswear Men's Mesh Hat Trucker Hat Character Emblem Black Orange Ltt155",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/e88a961bb5cd4c683365b1febfbae490.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Men's Short Folding Wallet Premium Leather Slim Wallet Elegant Casual Black Ldp001",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-009",
			Description: "Linkswear Men's Short Folding Wallet Premium Leather Slim Wallet Elegant Casual Black Ldp001",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/8ae729c7899cc65a2e63687958a8513e.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Sandal Spon Hitam Sandal Jepit Pria Distro Original Linkswear - LNK03",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-010",
			Description: "Sandal Spon Hitam Sandal Jepit Pria Distro Original Linkswear - LNK03",
			Price:       95000,
			COGS:        57000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/938cf2236be3290ae643f611d2fbe5af.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Men's Short Folding Wallet Premium Leather Slim Wallet Elegant Casual Brown Ldp002",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-011",
			Description: "Linkswear Men's Short Folding Wallet Premium Leather Slim Wallet Elegant Casual Brown Ldp002",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/5d7283f2ce989ab88d3342f635434aa7.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Trucker Hat Gray Black Hat",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-012",
			Description: "Linkswear Trucker Hat Gray Black Hat",
			Price:       92500,
			COGS:        55500,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S1f21a4fe9bb44a0d962ca4690dc77915d.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Sandal jepit pria Linkswear 100% original,sandal gunung pria,sandal japit gunung,sandal pria dewasa,sandal eiger,sandal jepit distro,sandal anak",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-013",
			Description: "Sandal jepit pria Linkswear 100% original,sandal gunung pria,sandal japit gunung,sandal pria dewasa,sandal eiger,sandal jepit distro,sandal anak",
			Price:       115000,
			COGS:        69000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/1b4edb6cd240efc0f02cf003e83d01d3.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Sandal Spon Hitam Sandal Jepit Pria Distro Original Linkswear - LNK04",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-014",
			Description: "Sandal Spon Hitam Sandal Jepit Pria Distro Original Linkswear - LNK04",
			Price:       95000,
			COGS:        57000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/f974ae7c8ec5c20215a6dda3a532f319.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "LINKSWEAR Trucker Cap Pria Distro Jaring Warna Full Cream Eksklusif",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-015",
			Description: "LINKSWEAR Trucker Cap Pria Distro Jaring Warna Full Cream Eksklusif",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/7342e2638ac2e4a61b4a2f68ba6cd99c.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "LINKSWEAR TOPI TRUCKER CREAM TOSCA HITAM Hat",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-016",
			Description: "LINKSWEAR TOPI TRUCKER CREAM TOSCA HITAM Hat",
			Price:       92500,
			COGS:        55500,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S9585221bc3244f2ba0500cefcb66f933a.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Sandal Spon Stripe Dark Blue Sandal Jepit Pria Distro Original Linkswear - LNK02",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-017",
			Description: "Sandal Spon Stripe Dark Blue Sandal Jepit Pria Distro Original Linkswear - LNK02",
			Price:       95000,
			COGS:        57000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/c9af72a5335d45bd7a3e0c1baf8de07a.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "new LINKSWEAR topi jaring terbaru variasi CREAM HITAM Hat Trucker",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-018",
			Description: "new LINKSWEAR topi jaring terbaru variasi CREAM HITAM Hat Trucker",
			Price:       92500,
			COGS:        55500,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S421c2af4c073477086bcebeec2883073z.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "LINKSWEAR TOPI TRUCKER FULL NAVY BORDIL ORANGE Hat",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-019",
			Description: "LINKSWEAR TOPI TRUCKER FULL NAVY BORDIL ORANGE Hat",
			Price:       92500,
			COGS:        55500,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/Sc46129dc763b4719a1ae1cd24ca1babaI.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Men's Mesh Trucker Hat Character Hat Mustard Gray White 132",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-020",
			Description: "Linkswear Men's Mesh Trucker Hat Character Hat Mustard Gray White 132",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/5d6257a903bc3bc5187260573465cb5d.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "FUBAXS T-shirt / kaos hitam STREET RAT",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-021",
			Description: "FUBAXS T-shirt / kaos hitam STREET RAT",
			Price:       76500,
			COGS:        45900,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S48bd9e0e00c6455484d74ab24b39710fN.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "LINKSWEAR topi jaring distro model TRXLWC 002",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-022",
			Description: "LINKSWEAR topi jaring distro model TRXLWC 002",
			Price:       92500,
			COGS:        55500,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/Saaa8b650459d4554b3f30ce5d83d7d57u.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "FUBAXS T-shirt / kaos hitam STAY HUMBLE",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-023",
			Description: "FUBAXS T-shirt / kaos hitam STAY HUMBLE",
			Price:       76500,
			COGS:        45900,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S7e6d31fb5c8e481681cbc59a97e93156P.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "Linkswear Men's Mesh Trucker Hat Character Hat Black Army Gray 130",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-024",
			Description: "Linkswear Men's Mesh Trucker Hat Character Hat Black Army Gray 130",
			Price:       120000,
			COGS:        72000,
			Category:    "Accessories",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/p/01ac8993c461b06ae1db3bb6cfa95e04.png_200x200q80.png",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "FUBAXS T-shirt / kaos hitam - YELLOW CARD",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-025",
			Description: "FUBAXS T-shirt / kaos hitam - YELLOW CARD",
			Price:       76500,
			COGS:        45900,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/Se18a7617eed747ed91a226cfb3c6164eH.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "FUBAXS T-shirt / kaos hitam OLD CAR",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-026",
			Description: "FUBAXS T-shirt / kaos hitam OLD CAR",
			Price:       76500,
			COGS:        45900,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/Sc11841dd654f44a08d5037c054acb47fa.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
			Status:      "active",
			IsMaster:    true,
			MerchantID:  models.PusatID,
			SupplierID:  supplierID,
		},
		{
			Name:        "FUBAXS T-shirt / kaos hitam STAYCHILL",
			Slug:        "linkswear-" + uuid.New().String()[:8],
			SKU:         "LNK-PRD-027",
			Description: "FUBAXS T-shirt / kaos hitam STAYCHILL",
			Price:       76500,
			COGS:        45900,
			Category:    "T-Shirt",
			Brand:       "Linkswear",
			Image:       "https://img.lazcdn.com/g/ff/kf/S4ca37529cc5c4a17b526abee4c1dcefb3.jpg_200x200q80.jpg",
			Stock:       1000,
			Weight:      200,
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
