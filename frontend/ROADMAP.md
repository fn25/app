# Image Upload Integration Roadmap

## Backend Setup (Node.js/Express)

### 1. Install Dependencies
```bash
npm install express multer cloudinary dotenv cors
```

### 2. Create Upload Directory Structure
```
backend/
├── uploads/
│   ├── avatars/
│   ├── achievements/
│   └── documents/
├── routes/
│   └── upload.js
├── middleware/
│   └── uploadMiddleware.js
└── server.js
```

### 3. Configure Multer (Local Storage)
```javascript
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/avatars/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname))
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5000000 },
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb('Error: Images Only!');
    }
  }
});
```

### 4. Create Upload Route
```javascript
router.post('/upload/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  res.json({
    success: true,
    filename: req.file.filename,
    path: `/uploads/avatars/${req.file.filename}`
  });
});
```

### 5. Alternative: Cloudinary Integration
```javascript
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'nuralone/avatars',
    allowed_formats: ['jpg', 'png', 'jpeg', 'gif'],
    transformation: [{ width: 500, height: 500, crop: 'limit' }]
  }
});
```

## Frontend React Integration

### 1. Create Upload Component
```javascript
function ImageUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload/avatar', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      onUploadSuccess(data.path);
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {preview && <img src={preview} alt="Preview" />}
      <button onClick={handleUpload} disabled={!file || uploading}>
        {uploading ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  );
}
```

### 2. Add to Profile Page
```javascript
function ProfilePage() {
  const [avatarUrl, setAvatarUrl] = useState(null);

  return (
    <div className="profile-section">
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        {avatarUrl ? (
          <img src={avatarUrl} alt="Avatar" style={{ width: '80px', height: '80px', borderRadius: '12px' }} />
        ) : (
          <div className="avatar" style={{ width: '80px', height: '80px', margin: '0 auto 12px', fontSize: '32px' }}>N</div>
        )}
        <ImageUpload onUploadSuccess={(url) => setAvatarUrl(url)} />
      </div>
    </div>
  );
}
```

## Implementation Steps

1. **Phase 1: Backend Setup**
   - Install dependencies
   - Create upload routes
   - Test with Postman

2. **Phase 2: Frontend Integration**
   - Add file input component
   - Implement preview functionality
   - Connect to backend API

3. **Phase 3: Storage Solution**
   - Choose between local storage or cloud (Cloudinary/AWS S3)
   - Configure environment variables
   - Test upload/download flow

4. **Phase 4: Security & Validation**
   - Add file size limits
   - Implement file type validation
   - Add authentication/authorization
   - Sanitize filenames

5. **Phase 5: Optimization**
   - Add image compression
   - Implement progress bars
   - Add drag-and-drop support
   - Cache uploaded images
