// ============================================================================
// Seek the Spoils (Treasure Hunt Lab) 2026 - Supabase & Payment Configuration
// ============================================================================

window.TIMEVERSE_CONFIG = {
    // 1. Event Metadata & Table
    EVENT_NAME: "Seek the Spoils (Treasure Hunt Lab) 2026",
    EVENT_SLUG: "seek-the-spoils",
    TABLE_NAME: "registrations_seek_the_spoils",

    // 2. Supabase Project URL & Anon Key
    SUPABASE_URL: "https://prpszikxiaknvpnoieaz.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_4q7Mze9Y_AS_JhgjhRWoxg_BCiKFVJS",

    // 3. Storage Bucket Name for payment screenshots
    STORAGE_BUCKET: "payment-screenshots",

    // 4. Team Size & Payment QR / Fee Settings
    TEAM_SIZE_MIN: 4,
    TEAM_SIZE_MAX: 4,
    FEE_PER_PERSON: 50,
    PAYMENT_QR_BY_SIZE: {
        4: "./Qrcode%20200.jpeg"
    },
    PAYMENT_QR_IMAGE_URL: "./Qrcode%20200.jpeg",
    UPI_ID: "sahilsingh272003-1@oksbi",
    PAYEE_NAME: "Tantra Utsav - SEEK THE SPOILS",
    REGISTRATION_FEE_TEXT: "₹200 per  team",

    // 5. Confirmation Email Settings (EmailJS client-side)
    ORGANIZER_EMAIL: "#tantrautsav26@gmail.com",
    EMAILJS_PUBLIC_KEY: "#1-eWLNdXjKaaWLJ6l",
    EMAILJS_SERVICE_ID: "#tantrautsav26kp@",
    EMAILJS_TEMPLATE_ID: "#template_coknkiq"
};
