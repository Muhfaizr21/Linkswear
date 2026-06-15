package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"linkswear/backend/models"
	"linkswear/backend/routes"
	"linkswear/backend/services"
	"linkswear/backend/seeder"
	"flag"

	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := buildDSN()
	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("❌ Gagal terhubung ke database:", err)
	}

	if getEnv("APP_ENV", "development") != "production" {
		log.Println("🛠️  Running database AutoMigrate...")
		DB.AutoMigrate(
		&models.User{}, &models.UserProfile{}, &models.Media{},
		&models.Merchant{}, &models.AffiliateMember{}, &models.MembershipTier{},
		&models.Category{}, &models.Product{}, &models.ProductVariant{}, &models.ProductTierCommission{},
		&models.Order{}, &models.OrderMerchantGroup{}, &models.OrderItem{},
		&models.Cart{}, &models.CartItem{},
		&models.AffiliateClickLog{}, &models.UserInteraction{}, &models.PlatformConfig{},
		&models.Brand{}, &models.Attribute{}, &models.Voucher{},
		&models.Dispute{}, &models.LogisticChannel{}, &models.Region{},
		&models.BlogPost{}, &models.Banner{},
		&models.Wishlist{}, &models.CategoryCommission{}, &models.MerchantCommission{},
		&models.AuditLog{}, &models.PayoutRequest{}, &models.Notification{},
		&models.Review{}, &models.ContactMessage{},
		&models.Permission{}, &models.Role{},
		&models.Wallet{}, &models.WalletTransaction{}, &models.WithdrawalRequest{}, &models.Refund{},
		&models.Inventory{}, &models.RestockRequest{}, &models.RestockItem{},
		&models.Supplier{}, &models.InboundStock{}, &models.InboundItem{}, &models.StockMutation{},
		// Affiliate portal models
		&models.AffiliateCommission{}, &models.AffiliateLink{},
		&models.AffiliateWithdrawal{},
		&models.AffiliateEducation{}, &models.AffiliateEvent{}, &models.PromoMaterial{},
		&models.AffiliateTurnoverSnapshot{}, &models.LeaderboardCache{},

		&models.PasswordReset{},
		// Commission Preset System (Multi-Level)
		&models.CommissionPreset{}, &models.CommissionPresetLevel{},
		&models.TierCommissionPreset{}, &models.TierCommissionPresetItem{},
		&models.MerchantCommissionPreset{},
		// Finance models
		&models.FinanceRevenueAllocation{}, &models.FinancialLocation{}, &models.MoneyMutation{},
		// Demographics models
		&models.UserLocationLog{}, &models.IPLocationCache{},
		)
	} else {
		log.Println("⚡ Production mode: AutoMigrate disabled")
	}
}

func buildDSN() string {
	sslMode := "disable"
	if os.Getenv("APP_ENV") == "production" && os.Getenv("DB_HOST") != "localhost" && os.Getenv("DB_HOST") != "127.0.0.1" {
		sslMode = "require"
	}
	return fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=%s",
		getEnv("DB_HOST", "localhost"),
		getEnv("DB_USER", "postgres"),
		getEnv("DB_PASSWORD", ""),
		getEnv("DB_NAME", "linkswear"),
		getEnv("DB_PORT", "5432"),
		sslMode,
	)
}

func getEnv(key, fallback string) string {
	if value, ok := os.LookupEnv(key); ok {
		return value
	}
	return fallback
}

func getEnvInt(key string, fallback int) int {
	val := getEnv(key, "")
	if val == "" {
		return fallback
	}
	var i int
	fmt.Sscanf(val, "%d", &i)
	return i
}

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("⚠️  Warning: .env file not found, using system environment variables")
	}

	ConnectDB()

	shouldSeed := flag.Bool("seed", false, "Populate database with sample data")
	shouldSeedChain := flag.Bool("seed-chain", false, "Populate database with 5-level affiliate chain")
	flag.Parse()

	if *shouldSeed {
		seeder.SeedAll(DB)
	} else if *shouldSeedChain {
		seeder.SeedAffiliateChain(DB)
	} else {
		// Auto-seed critical data even without --seed flag
		seeder.AutoSeedCriticalData(DB)
	}

	// Start Housekeeping Background Worker (Automation)
	go services.StartHousekeeping(DB)

	handler := routes.SetupRoutes(DB)

	uploadDir := getEnv("UPLOAD_DIR", "./uploads")
	uploadURL := getEnv("UPLOAD_URL_PREFIX", "/uploads/")
	fileServer := http.FileServer(http.Dir(uploadDir))
	mux := http.NewServeMux()
	mux.Handle(uploadURL, routes.CorsMiddleware(http.StripPrefix(uploadURL, fileServer)))
	mux.Handle("/", handler)

	port := getEnv("PORT", "8080")

	readTimeout := time.Duration(getEnvInt("SERVER_READ_TIMEOUT", 15)) * time.Second
	writeTimeout := time.Duration(getEnvInt("SERVER_WRITE_TIMEOUT", 15)) * time.Second
	idleTimeout := time.Duration(getEnvInt("SERVER_IDLE_TIMEOUT", 60)) * time.Second

	srv := &http.Server{
		Addr:         ":" + port,
		Handler:      mux,
		ReadTimeout:  readTimeout,
		WriteTimeout: writeTimeout,
		IdleTimeout:  idleTimeout,
	}

	log.Printf("🚀 Server running on port %s", port)
	log.Fatal(srv.ListenAndServe())
}

