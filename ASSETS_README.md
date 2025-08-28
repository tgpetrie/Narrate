# Adding Assets to Your Presentation

## 📁 Asset Organization

Your assets should go in the `public/` folder:

```
public/
├── assets/
│   ├── logos/
│   │   ├── bhabit-logo.png
│   │   ├── partner-logo.png
│   │   └── client-logo.png
│   ├── images/
│   │   ├── chart-market-share.png
│   │   ├── team-photo.jpg
│   │   └── product-screenshot.png
│   └── icons/
│       ├── checkmark.svg
│       └── arrow.svg
```

## 🖼️ How to Add Images to Slides

### Method 1: Add Logo to Existing Slide

```typescript
// In any SlideVisual.tsx file
<img
    src="/assets/logos/your-logo.png"
    alt="Your Logo"
    className="w-24 h-24 object-contain"
/>
```

### Method 2: Replace Slide Content with Image

```typescript
export const SlideXVisual: React.FC = () => {
    return (
        <div className="w-full h-full flex items-center justify-center p-8">
            <img
                src="/assets/images/your-image.jpg"
                alt="Your content"
                className="max-w-full max-h-full object-contain rounded-lg"
            />
        </div>
    );
};
```

## 🎯 Common Use Cases

### 1. Company Logo on Title Slide
- Add to `Slide1Visual.tsx`
- Position in corner or above main title

### 2. Product Screenshots
- Replace technical slides with actual product images
- Use `Slide4Visual.tsx` for platform demo

### 3. Charts and Data Visualization
- Replace `Slide3Visual.tsx` with market data charts
- Use PNG/JPG format for complex visualizations

### 4. Team Photos
- Add to `Slide11Visual.tsx` (Implementation Strategy)
- Show team behind the project

## 📝 File Naming Convention

- Use lowercase with hyphens: `bhabit-logo.png`
- Include descriptive names: `market-share-chart-2024.png`
- Group by type: logos, images, icons

## 🔧 Quick Setup

1. **Add your logo:**
   ```bash
   # Copy your logo to:
   cp /path/to/your/logo.png public/assets/logos/
   ```

2. **Update the slide:**
   ```typescript
   // In Slide1Visual.tsx, replace the path:
   src="/assets/logos/your-logo.png"
   ```

3. **Test it:**
   ```bash
   npm run dev
   ```

## 🚨 Important Notes

- Images in `public/` are served at root path (`/assets/logos/logo.png`)
- Use PNG for logos (transparent background)
- Use JPG for photos (smaller file size)
- Optimize images before adding (under 500KB recommended)
- Test on different screen sizes

## 🎨 Styling Tips

- Use `object-contain` to maintain aspect ratio
- Add `rounded-lg` for modern look
- Use `drop-shadow-lg` for depth
- Position with `absolute` for precise placement</content>
<parameter name="filePath">/Users/cdmxx/bhible/pres/bhabit_-audio-presentation/ASSETS_README.md
