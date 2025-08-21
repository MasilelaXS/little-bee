# Image Upload System Documentation

## Overview
The admin panel now includes a comprehensive image management system that allows users to:
- Upload images with drag-and-drop interface
- Crop images to create square thumbnails
- Add captions and categorize images
- Manage gallery with edit, delete, and feature/unfeature functionality
- Preview images in real-time

## Components

### ImageUploadCrop Component
Located: `src/admin/components/ImageUploadCrop.tsx`

**Features:**
- File upload with support for JPG, PNG, WebP
- Interactive cropping with square aspect ratio constraint
- Real-time preview of thumbnail
- Form fields for caption and category
- File size and name display
- Canvas-based thumbnail generation

**Props:**
- `onImageSave`: Callback function when image is saved
- `onCancel`: Callback function when upload is cancelled
- `categories`: Array of available categories

### DataEditor Gallery Section
The gallery editor has been completely rewritten to include:

**View Mode:**
- Grid layout showing actual images (not placeholders)
- Image metadata display (category, featured status, etc.)
- Error handling for missing images

**Edit Mode:**
- Add new images button
- Inline caption editing
- Delete image functionality
- Toggle featured status
- Hover actions overlay

## Technical Implementation

### Image Processing Pipeline
1. **File Selection**: User selects image file via drag-drop or file picker
2. **Preview**: Image is displayed with crop overlay
3. **Cropping**: User adjusts crop area (forced to square aspect)
4. **Thumbnail Generation**: Canvas API generates square thumbnail
5. **Save**: Both original and thumbnail are processed

### Thumbnail Generation
```typescript
const generateThumbnail = (image: HTMLImageElement, crop: PixelCrop): Promise<File>
```
- Creates 300x300px square thumbnail
- Uses HTML5 Canvas API
- Maintains image quality with 0.8 JPEG compression
- Returns as File object for upload

### State Management
- `editableGallery`: Local state for gallery modifications
- `hasChanges`: Tracks unsaved changes
- `showImageUpload`: Modal visibility control

## File Structure
```
src/admin/components/
├── DataEditor.tsx          # Main admin component
├── ImageUploadCrop.tsx     # Image upload and crop component
└── ...

src/data/
├── dataService.ts          # Data management utilities
└── ...
```

## Usage

### Adding New Images
1. Enable edit mode in admin
2. Navigate to Gallery tab
3. Click "Add Image" button
4. Select image file
5. Adjust crop area for thumbnail
6. Enter caption and select category
7. Click "Save Image"
8. Save changes to persist

### Managing Existing Images
- **Edit Caption**: Click on caption text in edit mode
- **Toggle Featured**: Click featured/unfeature button on hover
- **Delete Image**: Click delete button on hover (with confirmation)

## Important Notes

### Current Limitations
- Images are stored as blob URLs (temporary)
- No actual file upload to server implemented
- Changes are local until "Save Changes" is clicked

### For Production Implementation
You would need to:
1. Implement file upload endpoint
2. Add image storage (S3, Cloudinary, etc.)
3. Update dataService to persist changes
4. Add image optimization and multiple size generation
5. Implement proper error handling and loading states

## Dependencies
- `react-image-crop`: Interactive image cropping
- `html2canvas`: Canvas manipulation (if needed)
- `lucide-react`: Icons

## Installation
```bash
npm install react-image-crop html2canvas
```

## Browser Support
- Modern browsers with HTML5 Canvas support
- File API support required
- Blob URL support required
