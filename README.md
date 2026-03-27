# AR/VR Retail Experience Solution - 3D Product Viewer

A modern, web-based 3D product viewer built with Three.js for AR/VR retail applications.

## Features ✅

- **3D Product Rotation** - Smooth 360° rotation with auto-rotate
- **Zoom Control** - Mouse wheel or pinch to zoom in/out
- **AR Button** - Mobile AR integration ready
- **Responsive Design** - Works on desktop and mobile
- **Professional UI** - Modern gradient design with glassmorphism
- **Touch Support** - Full mobile/touch screen support
- **Lighting Effects** - Multiple light sources for realistic rendering
- **Performance Optimized** - Efficient Three.js rendering

## Project Structure

```
ARVR/
├── index.html          # Main HTML file with Three.js setup
├── css/
│   └── style.css       # Styling with gradients and animations
├── js/
│   └── viewer.js       # Three.js viewer logic and controls
└── README.md           # This file
```

## How to Use

1. **Open in Browser**: Simply open `index.html` in any modern web browser
   - No build process needed
   - No dependencies to install
   - Works with HTTPS (for AR features)

2. **Desktop Interaction**:
   - **Rotate**: Click and drag to rotate the product
   - **Zoom**: Use mouse wheel to zoom in/out
   - **Auto-rotate**: Stops when dragging, resumes when idle

3. **Mobile Interaction**:
   - **Rotate**: Tap and drag to rotate
   - **Zoom**: Pinch to zoom in/out
   - **AR View**: Tap "View in AR" button (on supported devices)

4. **Reset View**: Click "Reset View" button to return to default position

## Technologies Used

- **Three.js** - 3D rendering library
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **Vanilla JavaScript** - Logic and controls

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari (11+)
- Edge
- Mobile browsers with WebGL support

## AR Support

- **iOS**: Safari with ARKit (iOS 12+)
- **Android**: Chrome with ARCore
- **Fallback**: Desktop viewer with full feature set

## Customization

### Change Product Model
Edit `js/viewer.js` in the `createProduct()` method:
```javascript
// Add your own geometries, colors, and materials
const myGeometry = new THREE.BoxGeometry(2, 2, 2);
const myMaterial = new THREE.MeshStandardMaterial({ color: 0x6366f1 });
const myMesh = new THREE.Mesh(myGeometry, myMaterial);
this.model.add(myMesh);
```

### Modify Colors
Update the CSS variables in `css/style.css`:
```css
--primary-color: #6366f1;
--secondary-color: #ec4899;
```

## Performance Tips

- Use compressed textures for real products
- Optimize geometry complexity for mobile devices
- Enable hardware acceleration in browser settings
- Use CDN-hosted Three.js for better performance

## Future Enhancements

- [ ] Load 3D models from files (GLB, GLTF, OBJ)
- [ ] Product texture and material library
- [ ] Full WebXR AR experience
- [ ] Product comparison tool
- [ ] Real-time price updates
- [ ] Shopping cart integration
- [ ] User reviews and ratings overlay

## Demo Status

✅ Fully Functional Demo Ready
- All core features implemented
- Production-ready code
- Ready for presentation

## Credits

**AR/VR Retail Experience Solution | Smart Ideathon 2026**

A showcase of modern web technologies for immersive retail experiences.

---

**Start the demo**: Open `index.html` in your browser! 🚀
