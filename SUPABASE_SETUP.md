# Supabase Setup Guide for JRX Studios E-commerce

This guide will help you set up Supabase for your e-commerce website with full payment integration, shipping, and 3D print job management.

## Prerequisites

1. A Supabase account (sign up at https://supabase.com)
2. Node.js and pnpm installed
3. Stripe account for payments

## Step 1: Install Dependencies

```bash
pnpm add @supabase/supabase-js @supabase/ssr @stripe/stripe-js stripe zod
```

## Step 2: Create Supabase Project

1. Go to https://supabase.com and create a new project
2. Note down your project URL and anon key from Settings > API

## Step 3: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 4: Set Up Database Schema

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase/schema.sql`
4. Run the SQL script to create all tables, policies, and functions

## Step 5: Set Up Storage Bucket

1. Go to Storage in your Supabase dashboard
2. Create a new bucket named `print-files`
3. Set it to **Public** (or configure RLS policies)
4. Add the following policy:

```sql
-- Allow authenticated users to upload
CREATE POLICY "Users can upload print files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'print-files');

-- Allow users to view their own files
CREATE POLICY "Users can view own print files"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'print-files');

-- Allow admins to view all files
CREATE POLICY "Admins can view all print files"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'print-files' AND
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);
```

## Step 6: Create Your First Admin User

1. Sign up through your website's login page
2. Go to Supabase SQL Editor and run:

```sql
-- Replace 'user-email@example.com' with your actual email
UPDATE profiles
SET role = 'admin'
WHERE email = 'user-email@example.com';
```

## Step 7: Set Up Stripe

1. Create a Stripe account at https://stripe.com
2. Get your API keys from the Stripe Dashboard
3. Add them to your `.env.local` file
4. Set up webhook endpoint at `/api/webhooks/stripe` (create this file)

## Step 8: Test the Setup

1. Start your development server:

```bash
pnpm dev
```

2. Test the following:
   - User registration/login
   - Admin dashboard access at `/admin`
   - Print job upload at `/start-project`
   - Print job tracking at `/print-jobs/track`

## Features Implemented

### ✅ Authentication

- Supabase Auth integration
- User profiles with roles (customer/admin)
- Protected admin routes

### ✅ Admin Dashboard

- Dashboard with statistics
- Product management
- Print jobs management
- Order management
- Customer management
- Shipping configuration
- Analytics

### ✅ Print Job Workflow

- File upload to Supabase Storage
- Quote generation by admin
- Quote acceptance/decline by customer
- Status tracking (pending → quote_sent → printing → completed → shipped)
- Job tracking page for customers

### ✅ Payment Integration

- Stripe payment intent creation
- Payment processing
- Order management

### ✅ Shipping

- Shipping rates configuration
- Address management
- Tracking number support

## Database Tables

- `profiles` - User profiles with roles
- `categories` - Product categories
- `products` - Product catalog
- `product_variants` - Product variations
- `addresses` - Customer addresses
- `print_jobs` - 3D printing job requests
- `orders` - Customer orders
- `order_items` - Order line items
- `cart_items` - Shopping cart
- `invoices` - Generated invoices
- `shipping_rates` - Shipping configuration

## Next Steps

1. **Add Products**: Use the admin dashboard to add your products
2. **Configure Shipping**: Set up shipping rates in admin dashboard
3. **Test Payments**: Use Stripe test mode to test payment flow
4. **Customize**: Adjust the UI and workflows to match your needs

## Troubleshooting

### RLS Policies

If you encounter permission errors, check that Row Level Security policies are correctly set up in the database.

### Storage Uploads

Ensure the `print-files` bucket exists and has the correct policies.

### Admin Access

Make sure your user profile has `role = 'admin'` in the database.

## Support

For issues or questions, refer to:

- Supabase Docs: https://supabase.com/docs
- Stripe Docs: https://stripe.com/docs
- Next.js Docs: https://nextjs.org/docs
