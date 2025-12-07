// LEGO Color Palette - Complete list of official LEGO brick colors with RGB values
// Based on official LEGO color standards available in retail stores
const LEGO_COLORS = [
    // Basic Colors
    { name: 'White', rgb: [255, 255, 255] },
    { name: 'Black', rgb: [0, 0, 0] },
    { name: 'Bright Red', rgb: [196, 40, 27] },
    { name: 'Bright Blue', rgb: [13, 105, 171] },
    { name: 'Bright Yellow', rgb: [245, 205, 47] },
    { name: 'Bright Green', rgb: [75, 151, 74] },
    { name: 'Bright Orange', rgb: [254, 138, 24] },
    
    // Grays
    { name: 'Light Bluish Gray', rgb: [161, 165, 162] },
    { name: 'Dark Bluish Gray', rgb: [108, 110, 104] },
    { name: 'Light Gray', rgb: [156, 163, 168] },
    { name: 'Dark Gray', rgb: [109, 110, 108] },
    
    // Reds & Pinks
    { name: 'Dark Red', rgb: [114, 0, 18] },
    { name: 'Red', rgb: [201, 26, 9] },
    { name: 'Coral', rgb: [255, 109, 119] },
    { name: 'Dark Pink', rgb: [222, 55, 139] },
    { name: 'Pink', rgb: [252, 151, 172] },
    { name: 'Light Pink', rgb: [254, 204, 207] },
    { name: 'Magenta', rgb: [170, 77, 142] },
    { name: 'Medium Lavender', rgb: [172, 120, 186] },
    
    // Purples
    { name: 'Dark Purple', rgb: [63, 54, 145] },
    { name: 'Medium Purple', rgb: [129, 103, 169] },
    { name: 'Bright Purple', rgb: [205, 98, 152] },
    { name: 'Light Purple', rgb: [228, 173, 200] },
    { name: 'Bright Reddish Violet', rgb: [146, 57, 120] },
    { name: 'Medium Lilac', rgb: [52, 43, 117] },
    
    // Blues
    { name: 'Dark Blue', rgb: [0, 55, 104] },
    { name: 'Medium Blue', rgb: [91, 137, 200] },
    { name: 'Light Blue', rgb: [180, 210, 227] },
    { name: 'Sky Blue', rgb: [123, 182, 232] },
    { name: 'Sand Blue', rgb: [112, 129, 154] },
    { name: 'Dark Azure', rgb: [70, 155, 195] },
    { name: 'Medium Azure', rgb: [104, 195, 226] },
    { name: 'Lavender', rgb: [205, 164, 222] },
    
    // Greens
    { name: 'Dark Green', rgb: [40, 127, 70] },
    { name: 'Green', rgb: [35, 120, 65] },
    { name: 'Bright Green', rgb: [75, 159, 74] },
    { name: 'Medium Green', rgb: [115, 220, 161] },
    { name: 'Light Green', rgb: [194, 218, 184] },
    { name: 'Lime', rgb: [188, 230, 43] },
    { name: 'Yellowish Green', rgb: [223, 238, 165] },
    { name: 'Olive Green', rgb: [119, 119, 78] },
    { name: 'Sand Green', rgb: [112, 142, 124] },
    
    // Yellows & Oranges
    { name: 'Bright Light Yellow', rgb: [255, 240, 58] },
    { name: 'Light Yellow', rgb: [255, 230, 160] },
    { name: 'Nougat', rgb: [204, 142, 104] },
    { name: 'Light Orange', rgb: [249, 186, 97] },
    { name: 'Dark Orange', rgb: [168, 61, 21] },
    { name: 'Bright Light Orange', rgb: [248, 187, 61] },
    { name: 'Medium Orange', rgb: [255, 166, 0] },
    
    // Browns & Tans
    { name: 'Dark Brown', rgb: [53, 33, 0] },
    { name: 'Brown', rgb: [124, 92, 69] },
    { name: 'Reddish Brown', rgb: [89, 34, 0] },
    { name: 'Medium Brown', rgb: [124, 92, 69] },
    { name: 'Light Brown', rgb: [180, 128, 90] },
    { name: 'Dark Tan', rgb: [149, 121, 118] },
    { name: 'Tan', rgb: [215, 197, 153] },
    { name: 'Light Nougat', rgb: [254, 204, 176] },
    { name: 'Medium Nougat', rgb: [170, 125, 85] },
    { name: 'Dark Nougat', rgb: [173, 97, 64] },
    
    // Turquoise & Aqua
    { name: 'Dark Turquoise', rgb: [0, 143, 155] },
    { name: 'Light Turquoise', rgb: [49, 210, 197] },
    { name: 'Medium Turquoise', rgb: [0, 170, 164] },
    { name: 'Aqua', rgb: [211, 242, 234] },
    { name: 'Light Aqua', rgb: [204, 255, 255] },
    { name: 'Bright Light Blue', rgb: [159, 195, 233] },
    
    // Special Colors
    { name: 'Beige', rgb: [232, 218, 191] },
    { name: 'Fabuland Brown', rgb: [182, 123, 80] },
    { name: 'Earth Orange', rgb: [250, 156, 28] },
    { name: 'Earth Yellow', rgb: [104, 92, 67] },
    { name: 'Curry', rgb: [215, 169, 75] },
    { name: 'Fire Yellow', rgb: [251, 232, 144] },
    { name: 'Flame Yellowish Orange', rgb: [252, 172, 0] },
    { name: 'Reddish Gold', rgb: [172, 130, 71] },
    { name: 'Warm Gold', rgb: [170, 127, 46] },
    { name: 'Cool Yellow', rgb: [255, 255, 153] },
    { name: 'Dove Blue', rgb: [119, 201, 216] },
    { name: 'Medium Yellowish Green', rgb: [199, 210, 60] }
];

// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const resultsSection = document.getElementById('resultsSection');
const originalCanvas = document.getElementById('originalCanvas');
const legoCanvas = document.getElementById('legoCanvas');
const piecesGrid = document.getElementById('piecesGrid');
const totalPiecesSpan = document.getElementById('totalPieces');
const downloadBtn = document.getElementById('downloadBtn');
const newImageBtn = document.getElementById('newImageBtn');

let currentLegoImage = null;

// Upload area click handler
uploadArea.addEventListener('click', () => {
    imageInput.click();
});

// Drag and drop handlers
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        processImage(file);
    }
});

// File input change handler
imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        processImage(file);
    }
});

// Download button handler
downloadBtn.addEventListener('click', () => {
    if (currentLegoImage) {
        const link = document.createElement('a');
        link.download = 'lego-art.png';
        link.href = legoCanvas.toDataURL();
        link.click();
    }
});

// New image button handler
newImageBtn.addEventListener('click', () => {
    resultsSection.style.display = 'none';
    imageInput.value = '';
    currentLegoImage = null;
});

// Process uploaded image
function processImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            // Display original image
            displayOriginalImage(img);
            
            // Convert to LEGO
            const legoData = convertToLego(img);
            
            // Display LEGO version
            displayLegoImage(legoData);
            
            // Show results
            resultsSection.style.display = 'block';
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Display original image on canvas
function displayOriginalImage(img) {
    const ctx = originalCanvas.getContext('2d');
    originalCanvas.width = 320;
    originalCanvas.height = 320;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, 320, 320);
}

// Convert image to LEGO format
function convertToLego(img) {
    const GRID_SIZE = 32;
    
    // Create temporary canvas to resize image to 32x32
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = GRID_SIZE;
    tempCanvas.height = GRID_SIZE;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.imageSmoothingEnabled = true;
    tempCtx.drawImage(img, 0, 0, GRID_SIZE, GRID_SIZE);
    
    // Get pixel data
    const imageData = tempCtx.getImageData(0, 0, GRID_SIZE, GRID_SIZE);
    const pixels = imageData.data;
    
    // Convert each pixel to nearest LEGO color
    const legoGrid = [];
    const colorCounts = {};
    
    for (let y = 0; y < GRID_SIZE; y++) {
        const row = [];
        for (let x = 0; x < GRID_SIZE; x++) {
            const i = (y * GRID_SIZE + x) * 4;
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];
            const a = pixels[i + 3];
            
            // Find nearest LEGO color
            let nearestColor;
            if (a < 128) {
                // Transparent pixel - use white
                nearestColor = LEGO_COLORS[0];
            } else {
                nearestColor = findNearestLegoColor(r, g, b);
            }
            
            row.push(nearestColor);
            
            // Count colors
            if (!colorCounts[nearestColor.name]) {
                colorCounts[nearestColor.name] = {
                    color: nearestColor,
                    count: 0
                };
            }
            colorCounts[nearestColor.name].count++;
        }
        legoGrid.push(row);
    }
    
    return {
        grid: legoGrid,
        colorCounts: colorCounts,
        size: GRID_SIZE
    };
}

// Find nearest LEGO color using Euclidean distance
function findNearestLegoColor(r, g, b) {
    let minDistance = Infinity;
    let nearestColor = LEGO_COLORS[0];
    
    for (const color of LEGO_COLORS) {
        const distance = Math.sqrt(
            Math.pow(r - color.rgb[0], 2) +
            Math.pow(g - color.rgb[1], 2) +
            Math.pow(b - color.rgb[2], 2)
        );
        
        if (distance < minDistance) {
            minDistance = distance;
            nearestColor = color;
        }
    }
    
    return nearestColor;
}

// Display LEGO image on canvas
function displayLegoImage(legoData) {
    const PIXEL_SIZE = 10; // Size of each LEGO brick in pixels
    const size = legoData.size;
    
    legoCanvas.width = size * PIXEL_SIZE;
    legoCanvas.height = size * PIXEL_SIZE;
    
    const ctx = legoCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    
    // Draw each LEGO brick
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const color = legoData.grid[y][x];
            const rgb = color.rgb;
            
            // Draw brick with slight 3D effect
            ctx.fillStyle = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
            ctx.fillRect(x * PIXEL_SIZE, y * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE);
            
            // Add border for brick effect
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x * PIXEL_SIZE, y * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE);
            
            // Add small highlight for 3D effect
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.fillRect(
                x * PIXEL_SIZE + 1,
                y * PIXEL_SIZE + 1,
                PIXEL_SIZE - 2,
                2
            );
        }
    }
    
    currentLegoImage = legoData;
    displayColorCounts(legoData.colorCounts);
}

// Display color counts
function displayColorCounts(colorCounts) {
    piecesGrid.innerHTML = '';
    
    // Sort by count (descending)
    const sortedColors = Object.values(colorCounts).sort((a, b) => b.count - a.count);
    
    let totalPieces = 0;
    
    sortedColors.forEach(item => {
        totalPieces += item.count;
        
        const pieceItem = document.createElement('div');
        pieceItem.className = 'piece-item';
        
        const rgb = item.color.rgb;
        const colorSwatch = document.createElement('div');
        colorSwatch.className = 'color-swatch';
        colorSwatch.style.backgroundColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
        
        const pieceInfo = document.createElement('div');
        pieceInfo.className = 'piece-info';
        
        const pieceName = document.createElement('div');
        pieceName.className = 'piece-name';
        pieceName.textContent = item.color.name;
        
        const pieceCount = document.createElement('div');
        pieceCount.className = 'piece-count';
        pieceCount.textContent = `${item.count} pieces`;
        
        pieceInfo.appendChild(pieceName);
        pieceInfo.appendChild(pieceCount);
        
        pieceItem.appendChild(colorSwatch);
        pieceItem.appendChild(pieceInfo);
        
        piecesGrid.appendChild(pieceItem);
    });
    
    totalPiecesSpan.textContent = totalPieces;
}
