# Frontend - Insurance Coverage Web Interface

A simple, responsive web interface for validating medical study coverage against insurance provider lists. Built with vanilla HTML, CSS, and JavaScript for maximum compatibility and ease of deployment.

## 🏗️ Architecture

The frontend is built with:
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox
- **Vanilla JavaScript**: No framework dependencies
- **Fetch API**: Modern HTTP client

## 📁 Project Structure

```
frontend/
├── index.html          # Main HTML file
├── main.js            # JavaScript application logic
├── style.css          # CSS styles
└── img/               # Static assets
    └── copy.png       # Copy icon
```

## 🚀 Quick Start

### Option 1: Direct File Access
1. Open `index.html` directly in your web browser
2. Ensure the backend server is running on `http://localhost:3000`

### Option 2: Local Server (Recommended)
1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Serve the frontend with any static file server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve frontend
   
   # Using Live Server (VS Code extension)
   # Right-click index.html → "Open with Live Server"
   ```

3. Open `http://localhost:8000` in your browser

## 🎨 Features

### User Interface
- **Clean Design**: Modern, medical-focused interface
- **Responsive Layout**: Works on desktop and mobile devices
- **Real-time Validation**: Instant coverage checking
- **Copy to Clipboard**: Easy copying of coverage results
- **Error Handling**: User-friendly error messages

### Functionality
- **Study Input**: Text input for medical study descriptions
- **Coverage Validation**: Real-time API calls to backend
- **Result Display**: Shows coverage and reasoning
- **Loading States**: Visual feedback during API calls

## 🔧 Usage

### Basic Usage

1. **Enter Study Description**
   - Type a medical study description in the input field
   - Examples: "urotac", "resonancia de cabeza", "tomografia de abdomen"

2. **Check Coverage**
   - Click the "Check" button
   - Wait for the API response

3. **View Results**
   - Coverage name (clickable to copy)
   - Detailed reasoning for the decision

### Example Inputs

| Input | Expected Coverage |
|-------|------------------|
| `urotac` | TOMOGRAFIA DE ABDOMEN |
| `resonancia de cabeza` | RESONANCIA CABEZA (CEREBRAL) IRM |
| `tomografia de rodilla` | TOMOGRAFIA DE RODILLA |
| `rmn de columna lumbar` | RESONANCIA MAGNETICA COLUMNA LUMBAR |

## 🎨 Customization

### Styling

The interface uses CSS custom properties for easy theming:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --success-color: #27ae60;
    --error-color: #e74c3c;
    --background-color: #f8f9fa;
    --text-color: #2c3e50;
}
```

### Modifying Styles

Edit `style.css` to customize:
- Colors and themes
- Layout and spacing
- Typography
- Responsive breakpoints

### Adding Features

Extend `main.js` to add:
- Input validation
- History tracking
- Export functionality
- Additional UI elements

## 🔌 API Integration

### Backend Communication

The frontend communicates with the backend via:

```javascript
const response = await fetch(`http://localhost:3000/homologate-study/${input}`);
```

### Error Handling

The application handles various error scenarios:
- Network errors
- API errors (404, 500)
- Invalid responses
- Empty inputs

### Response Format

Expected API response:
```json
{
  "coverage": "TOMOGRAFIA DE ABDOMEN",
  "reasoning": "Detailed explanation of coverage decision"
}
```

## 📱 Responsive Design

### Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

### Mobile Features

- Touch-friendly buttons
- Optimized input fields
- Responsive typography
- Swipe-friendly interface

## 🛠️ Development

### Local Development

1. **Start Backend**
   ```bash
   cd backend
   npm run dev
   ```

2. **Serve Frontend**
   ```bash
   # Using any static server
   npx serve frontend
   ```

3. **Open Browser**
   - Navigate to `http://localhost:3000` (or your server port)

### Debugging

Enable browser developer tools to:
- Monitor network requests
- Debug JavaScript errors
- Inspect CSS styles
- Test responsive design

### Browser Compatibility

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔧 Configuration

### Backend URL

To change the backend URL, modify the fetch URL in `main.js`:

```javascript
// Change this line
const response = await fetch(`http://localhost:3000/homologate-study/${input}`);

// To your backend URL
const response = await fetch(`https://your-backend-url.com/homologate-study/${input}`);
```

### CORS Configuration

Ensure the backend has CORS enabled for cross-origin requests:

```javascript
// In backend/src/index.ts
app.use(cors());
```

## 🚀 Deployment

### Static Hosting

Deploy to any static hosting service:
- **Netlify**: Drag and drop the frontend folder
- **Vercel**: Connect your repository
- **GitHub Pages**: Push to gh-pages branch
- **AWS S3**: Upload files to S3 bucket

### CDN Integration

For production, consider:
- Minifying CSS and JavaScript
- Adding a CDN for faster loading
- Implementing caching strategies

## 🧪 Testing

### Manual Testing

1. **Input Validation**
   - Test empty inputs
   - Test special characters
   - Test very long inputs

2. **API Integration**
   - Test with valid studies
   - Test with invalid studies
   - Test network errors

3. **UI/UX**
   - Test on different screen sizes
   - Test copy functionality
   - Test loading states

### Automated Testing

Consider adding:
- Unit tests for JavaScript functions
- Integration tests for API calls
- E2E tests for user workflows

## 🔍 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend CORS is enabled
   - Check backend URL configuration

2. **API Connection Issues**
   - Verify backend server is running
   - Check network connectivity
   - Verify API endpoint URLs

3. **Copy Functionality Not Working**
   - Check browser permissions
   - Ensure HTTPS in production
   - Test in different browsers

### Debug Mode

Enable console logging:

```javascript
// Add to main.js for debugging
console.log('Input:', input);
console.log('Response:', data);
```

## 📚 Dependencies

### None!

This frontend has zero dependencies, making it:
- Fast to load
- Easy to deploy
- Simple to maintain
- Compatible everywhere

## 🤝 Contributing

1. Follow HTML5 semantic standards
2. Use modern CSS features
3. Write clean, readable JavaScript
4. Test across different browsers
5. Maintain responsive design

## 📄 License

This project is licensed under the ISC License.
