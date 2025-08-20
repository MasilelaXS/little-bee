#!/bin/bash

# Create subdirectories
mkdir -p "assets/images/logos"
mkdir -p "assets/images/gallery" 
mkdir -p "assets/images/hero"
mkdir -p "assets/images/about"
mkdir -p "assets/fonts"
mkdir -p "assets/pdfs"

# Download CSS files
echo "Downloading CSS files..."
curl -o "assets/css/stylesheet_combined_7ab95da1351bf93f531a1065f559e11e.css" "https://www.littlebeedaycare.co.za/tmp/cache/stylesheet_combined_7ab95da1351bf93f531a1065f559e11e.css"
curl -o "assets/css/stylesheet_combined_a7cc2b7e7e0dbd7b57e104cd08cc38e0.css" "https://www.littlebeedaycare.co.za/tmp/cache/stylesheet_combined_a7cc2b7e7e0dbd7b57e104cd08cc38e0.css"

# Download JavaScript files
echo "Downloading JavaScript files..."
curl -o "assets/js/javascript_combined.js" "https://www.littlebeedaycare.co.za/javascript_combined.js"

# Download fonts
echo "Downloading fonts..."
curl -o "assets/fonts/fa-solid-900.woff2" "https://www.littlebeedaycare.co.za/uploads/TBS/fonts/fa-solid-900.woff2"

# Download favicon
echo "Downloading favicon..."
curl -o "assets/favicon.ico" "https://www.littlebeedaycare.co.za/favicon.ico"
curl -o "assets/favicon.icns" "https://www.littlebeedaycare.co.za/favicon.icns"

# Download logo images (mobile and desktop versions)
echo "Downloading logo images..."
curl -o "assets/images/logos/logo-mobile.png" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-a45f27c0dee12363c45eab5e73501f02.png"
curl -o "assets/images/logos/logo-desktop.png" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-17015427c2e71b1ba4aa2ac386e280cc.png"

# Download hero/main slider images (different sizes)
echo "Downloading hero images..."
curl -o "assets/images/hero/hero-400w.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-35c0410658830141651c66df6dd62ba0.jpg"
curl -o "assets/images/hero/hero-800w.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-d6833fa3db3f443f7c831c0ff89d464e.jpg"
curl -o "assets/images/hero/hero-1024w.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-b878b2f345b54ca4bd205b231cb8dc04.jpg"
curl -o "assets/images/hero/hero-1200w.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-3268cb0ca15e2a2a78d50079d2cf11ff.jpg"

# Download about us image
echo "Downloading about us image..."
curl -o "assets/images/about/about-us.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-3b499b7c8191b2e6dc57c8b13aa4eb0c.jpg"

# Download gallery images (thumbnails)
echo "Downloading gallery thumbnail images..."
curl -o "assets/images/gallery/thumb-1.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-2219b472e6d192f178adeac84c48ca93.jpg"
curl -o "assets/images/gallery/thumb-2.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-b4e9b79f3313a0594c6ddf9b9c696980.jpg"
curl -o "assets/images/gallery/thumb-3.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-565fc059f392b7748700c4a47e37dca5.jpg"
curl -o "assets/images/gallery/thumb-4.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-80cb0c0806ec8f891522f68d16652654.jpg"
curl -o "assets/images/gallery/thumb-5.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-c672659fb4327d7fe5b3af305981face.jpg"
curl -o "assets/images/gallery/thumb-6.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-e828b25d666e28d8d166c45ca60c9738.jpg"
curl -o "assets/images/gallery/thumb-7.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-e0e9871e180cc238d0e65a102ec0c4b1.jpg"
curl -o "assets/images/gallery/thumb-8.jpg" "https://www.littlebeedaycare.co.za/uploads/_CGSmartImage/img-1a851beeae48d179aa905b5f5013d9bc.jpg"

# Download gallery images (full size)
echo "Downloading full-size gallery images..."
curl -o "assets/images/gallery/full-1.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.28.04.jpeg"
curl -o "assets/images/gallery/full-2.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.27.56.jpeg"
curl -o "assets/images/gallery/full-3.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.28.03.jpeg"
curl -o "assets/images/gallery/full-4.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.27.51.jpeg"
curl -o "assets/images/gallery/full-5.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.28.01.jpeg"
curl -o "assets/images/gallery/full-6.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.21.53.jpeg"
curl -o "assets/images/gallery/full-7.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.21.55%20%281%29.jpeg"
curl -o "assets/images/gallery/full-8.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.27.59%20%281%29.jpeg"
curl -o "assets/images/gallery/full-9.jpeg" "https://www.littlebeedaycare.co.za/uploads/images/Gallery/Slide/WhatsApp%20Image%202023-03-03%20at%2012.27.58%20%281%29.jpeg"

# Download PDF files
echo "Downloading PDF files..."
curl -o "assets/pdfs/application-forms-little-bee-2026.pdf" "https://www.littlebeedaycare.co.za/uploads/APPLICATION%20FORMS%20%20LITLLE%20BEE%202026%20-july.pdf"
curl -o "assets/pdfs/fees-structure-stationery-2026.pdf" "https://www.littlebeedaycare.co.za/uploads/FEES%20STRUCTURE%20%20Stationery%202026%20LITTLE%20BEE.pdf"
curl -o "assets/pdfs/application-forms-memis-2026.pdf" "https://www.littlebeedaycare.co.za/uploads/APPLICATION%20FORMS%20MEMIS%202026%20July.pdf"
curl -o "assets/pdfs/fees-structure-stationery-2025.pdf" "https://www.littlebeedaycare.co.za/uploads/FEES%20STRUCTURE%20%20Stationery%202025.pdf"
curl -o "assets/pdfs/required-documents-2025.pdf" "https://www.littlebeedaycare.co.za/uploads/2025%20-%20REQUIRED%20DOCUMENTS%20WHEN%20APPLYING.pdf"

echo "All assets downloaded successfully!"
