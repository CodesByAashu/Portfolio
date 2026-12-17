#!/bin/sh
# Run once: sh set-domain.sh https://your-domain
set -eu
D=${1:?Give your domain, e.g. https://example.com}; D=${D%/}
grep -q 'rel="canonical"' index.html && { echo "Domain already set"; exit 1; }
sed -i.bak "s|content=\"/og.png\"|content=\"$D/og.png\"|; s|<link rel=\"icon\"|<link rel=\"canonical\" href=\"$D/\">\n<meta property=\"og:url\" content=\"$D/\">\n&|" index.html
rm index.html.bak
printf '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>%s/</loc></url></urlset>\n' "$D" > sitemap.xml
echo "Sitemap: $D/sitemap.xml" >> robots.txt
