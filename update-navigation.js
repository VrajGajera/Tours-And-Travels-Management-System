const fs = require('fs');
const path = require('path');

// Pages that need to be updated
const pages = [
  'Destinations.js',
  'Places.js',
  'Contact.js',
  'AdminPanel.js',
  'UserPanel.js'
];

const pagesDir = path.join(__dirname, 'src', 'pages');

pages.forEach(pageName => {
  const filePath = path.join(pagesDir, pageName);
  
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add Navigation import
    if (!content.includes('import Navigation from')) {
      content = content.replace(
        /import.*from.*['"]react-toastify['"];?\n/,
        (match) => match + "import Navigation from '../components/Navigation';\n"
      );
    }
    
    // Replace navigation section
    content = content.replace(
      /<nav className="navbar">[\s\S]*?<\/nav>/,
      '<Navigation currentPage="' + pageName.replace('.js', '').toLowerCase() + '" />'
    );
    
    // Remove unused imports
    content = content.replace(/FaBars|FaTimes|FaUser|FaCog/g, '');
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${pageName}`);
  } else {
    console.log(`File not found: ${pageName}`);
  }
});

console.log('Navigation update completed!'); 