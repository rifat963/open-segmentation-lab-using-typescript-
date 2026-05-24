export type CourseModule = {
  number: string;
  slug: string;
  title: string;
  summary: string;
  outcomes: string[];
  lectures: {
    title: string;
    description: string;
  }[];
  labs?: string[];
  badges: string[];
  keyTerms: string[];
  infograph: {
    node: string;
    title: string;
    description: string;
  }[];
  scenarios: {
    title: string;
    prompt: string;
  }[];
};

export const cse438Modules: CourseModule[] = [
  {
    number: "01",
    slug: "module-1-foundations",
    title: "DIP Foundations and Image Representation",
    summary:
      "Introduction to digital image processing, key stages, sampling, quantization, pixel relationships, adjacency, distance measures, and arithmetic or logical image operations.",
    outcomes: ["CO1"],
    lectures: [
      {
        title: "Lectures 1-2: Introduction and Key Stages",
        description:
          "Define digital image processing, identify real-life applications, and trace the core stages from acquisition to output.",
      },
      {
        title: "Lectures 3-5: Sampling, Quantization, Pixels and Distance",
        description:
          "Analyze sampling rate, quantization levels, pixel adjacency, 4-connected and 8-connected neighborhoods, and common distance measures.",
      },
      {
        title: "Lecture 6: Arithmetic and Logical Operations",
        description:
          "Apply image addition, subtraction, multiplication, division, masking, blending, and Boolean operations for basic image manipulation.",
      },
    ],
    labs: ["Lab 1", "Lab 2"],
    badges: ["CO1", "Lectures 1-6", "Lab 1-2"],
    keyTerms: [
      "Sampling and quantization",
      "Pixel adjacency",
      "Euclidean, city-block, chessboard distance",
      "Arithmetic and logical operations",
    ],
    infograph: [
      {
        node: "1",
        title: "Acquire",
        description: "A camera samples a continuous visual scene through a sensor grid.",
      },
      {
        node: "2",
        title: "Quantize",
        description: "Continuous intensities become finite gray or color values.",
      },
      {
        node: "3",
        title: "Relate pixels",
        description: "Neighborhoods and distances define connectivity, regions, and paths.",
      },
      {
        node: "4",
        title: "Operate",
        description: "Arithmetic and logical tools combine, mask, and transform images.",
      },
    ],
    scenarios: [
      {
        title: "Low-bandwidth medical upload",
        prompt:
          "A clinic must upload X-ray previews over a slow network. Decide how much downsampling and quantization can be tolerated before diagnostic structures become unreliable.",
      },
      {
        title: "Industrial mask alignment",
        prompt:
          "A factory camera compares a part image with a reference mask. Explain which pixel operations and distance measures help identify missing regions.",
      },
    ],
  },
  {
    number: "02",
    slug: "module-2-gray-level",
    title: "Gray-Level Transformations and Histogram Processing",
    summary:
      "Point operations, thresholding, bit-plane slicing, contrast stretching, intensity slicing, logarithmic and power-law transformations, histogram equalization, and histogram matching.",
    outcomes: ["CO1"],
    lectures: [
      {
        title: "Lectures 7-8: Point Operations and Thresholding",
        description:
          "Apply gray-level transformations including identity, negative, log, power-law, piecewise linear functions, and simple thresholding.",
      },
      {
        title: "Lectures 9-10: Bit-Plane and Contrast Stretching",
        description:
          "Decompose images into bit planes, apply intensity-level slicing, and stretch contrast using linear and piecewise transformations.",
      },
      {
        title: "Lecture 11: Histogram Equalization and Matching",
        description:
          "Compute image histograms, apply histogram equalization to improve contrast, and perform histogram specification for target distribution matching.",
      },
    ],
    labs: ["Lab 3", "Lab 4"],
    badges: ["CO1", "Lectures 7-11", "Lab 3-4"],
    keyTerms: [
      "Gray-level transformation",
      "Log and power-law (gamma) transform",
      "Bit-plane slicing",
      "Contrast stretching",
      "Histogram equalization",
      "Histogram matching",
    ],
    infograph: [
      {
        node: "1",
        title: "Map",
        description: "A point function maps each pixel intensity to a new value independently.",
      },
      {
        node: "2",
        title: "Stretch",
        description: "Linear contrast stretching spreads intensities across the full range.",
      },
      {
        node: "3",
        title: "Equalize",
        description: "Histogram equalization flattens the distribution for global enhancement.",
      },
      {
        node: "4",
        title: "Match",
        description: "Histogram specification transforms one image to match a target distribution.",
      },
    ],
    scenarios: [
      {
        title: "Underexposed X-ray enhancement",
        prompt:
          "A radiologist receives consistently underexposed chest X-rays. Propose a pipeline using power-law transformation and histogram equalization to improve soft-tissue visibility.",
      },
      {
        title: "Satellite night-time scene",
        prompt:
          "A satellite returns low-contrast night imagery of urban areas. Compare log transformation versus histogram equalization and justify which better preserves structural detail.",
      },
    ],
  },
  {
    number: "03",
    slug: "module-3-spatial-filtering",
    title: "Spatial Filtering and Derivative Operators",
    summary:
      "Spatial filtering fundamentals, smoothing filters, sharpening filters, unsharp masking, high boost filtering, and first-order or second-order derivative filters for edges.",
    outcomes: ["CO2"],
    lectures: [
      {
        title: "Lectures 12-13: Spatial Filtering Fundamentals",
        description:
          "Understand convolution and correlation in the spatial domain, and implement mean, weighted mean, and median filters for image smoothing.",
      },
      {
        title: "Lectures 14-15: Sharpening and Edge Enhancement",
        description:
          "Apply Laplacian, unsharp masking, and high-boost filtering to sharpen images and enhance edges.",
      },
      {
        title: "Lecture 16: Derivative Operators",
        description:
          "Compute image gradients using Sobel, Prewitt, and Roberts operators. Understand second-order derivatives and the Laplacian of Gaussian (LoG). Apply Canny edge detection.",
      },
    ],
    labs: ["Lab 5", "Lab 6", "Lab 7"],
    badges: ["CO2", "Lectures 12-16", "Lab 5-7"],
    keyTerms: [
      "Convolution and correlation",
      "Mean and Gaussian filter",
      "Median filter",
      "Laplacian sharpening",
      "Unsharp masking",
      "Sobel, Prewitt, LoG, Canny",
    ],
    infograph: [
      {
        node: "1",
        title: "Convolve",
        description: "A kernel slides over the image and produces weighted sums at each location.",
      },
      {
        node: "2",
        title: "Smooth",
        description: "Low-pass filters reduce noise by averaging neighboring pixels.",
      },
      {
        node: "3",
        title: "Sharpen",
        description: "High-pass filters amplify rapid intensity changes to enhance edges.",
      },
      {
        node: "4",
        title: "Detect",
        description: "Gradient operators and Canny locate significant edge boundaries.",
      },
    ],
    scenarios: [
      {
        title: "Fingerprint enhancement pipeline",
        prompt:
          "A forensics lab processes low-quality fingerprint scans. Design a spatial filtering pipeline using smoothing, sharpening, and Canny edge detection to enhance ridge clarity.",
      },
      {
        title: "Blurry microscopy stack",
        prompt:
          "A biology researcher shares blurry cell microscopy images with salt-and-pepper noise. Compare median filtering versus Gaussian filtering and justify the best approach.",
      },
    ],
  },
  {
    number: "04",
    slug: "module-4-transforms-frequency",
    title: "Transforms, Compression and Frequency Processing",
    summary:
      "Discrete Fourier Transform, image compression, DCT, wavelet transform, Hough transform, and frequency domain low-pass and high-pass filters.",
    outcomes: ["CO2"],
    lectures: [
      {
        title: "Lectures 17-18: DFT and Frequency Domain Filters",
        description:
          "Compute the 2D DFT, visualize the spectrum, apply frequency domain low-pass and high-pass filters including ideal, Butterworth, and Gaussian variants.",
      },
      {
        title: "Lecture 19: DCT, Wavelets and Compression",
        description:
          "Understand the Discrete Cosine Transform used in JPEG compression, wavelet decomposition using PyWavelets, and the effect of compression on image quality.",
      },
      {
        title: "Lecture 20: Hough Transform",
        description:
          "Use the Hough transform to detect lines and circles in images through voting in parameter space.",
      },
    ],
    labs: ["Lab 8", "Lab 9"],
    badges: ["CO2", "Lectures 17-20", "Lab 8-9"],
    keyTerms: [
      "2D DFT and power spectrum",
      "Ideal, Butterworth, Gaussian filters",
      "Discrete Cosine Transform (DCT)",
      "Wavelet transform",
      "Hough transform",
      "Frequency domain filtering",
    ],
    infograph: [
      {
        node: "1",
        title: "Transform",
        description: "The DFT converts an image into frequency components.",
      },
      {
        node: "2",
        title: "Filter",
        description: "Multiply the spectrum by a filter mask to suppress or pass frequencies.",
      },
      {
        node: "3",
        title: "Invert",
        description: "The inverse DFT recovers the filtered spatial image.",
      },
      {
        node: "4",
        title: "Compress",
        description: "DCT and wavelets enable lossy compression by discarding insignificant coefficients.",
      },
    ],
    scenarios: [
      {
        title: "Periodic noise removal",
        prompt:
          "Scanned document images contain periodic banding noise from the scanner. Explain how a notch filter in the frequency domain removes this specific noise pattern.",
      },
      {
        title: "JPEG artifact analysis",
        prompt:
          "A photojournalist notices blocking artifacts in heavily compressed news images. Explain the DCT-based compression steps that cause these artifacts and how quality factor affects them.",
      },
    ],
  },
  {
    number: "05",
    slug: "module-5-restoration",
    title: "Image Restoration and Noise Modeling",
    summary:
      "Image restoration models, restoration in the presence of noise, Gaussian and impulse noise, inverse filtering, Wiener filtering, and restoration quality comparison.",
    outcomes: ["CO3"],
    lectures: [
      {
        title: "Lectures 21-22: Degradation Model and Noise Types",
        description:
          "Formulate the image degradation model H(u,v), model Gaussian and salt-and-pepper noise distributions, and apply mean and order-statistics filters for noise reduction.",
      },
      {
        title: "Lecture 22 (continued): Wiener and Inverse Filtering",
        description:
          "Apply inverse filtering and understand its sensitivity to noise. Apply Wiener filtering as a minimum mean-square-error restoration approach. Evaluate restoration using PSNR.",
      },
    ],
    labs: ["Lab 10"],
    badges: ["CO3", "Lectures 21-22", "Lab 10"],
    keyTerms: [
      "Degradation model",
      "Gaussian noise",
      "Salt-and-pepper noise",
      "Inverse filtering",
      "Wiener filter",
      "PSNR",
    ],
    infograph: [
      {
        node: "1",
        title: "Model",
        description: "The degraded image = original convolved with blur kernel + noise.",
      },
      {
        node: "2",
        title: "Identify",
        description: "Characterize the noise type and blur kernel from observations.",
      },
      {
        node: "3",
        title: "Restore",
        description: "Apply inverse or Wiener filter to recover the original signal.",
      },
      {
        node: "4",
        title: "Evaluate",
        description: "PSNR and visual inspection measure restoration quality.",
      },
    ],
    scenarios: [
      {
        title: "Motion-blurred traffic camera",
        prompt:
          "A traffic enforcement camera captures motion-blurred license plates. Compare inverse filtering and Wiener filtering in terms of noise sensitivity and restoration quality.",
      },
      {
        title: "Medical image denoising",
        prompt:
          "MRI images from an older scanner contain Gaussian noise. Propose a restoration pipeline including noise estimation, filter selection, and PSNR-based evaluation.",
      },
    ],
  },
  {
    number: "06",
    slug: "module-6-segmentation-color",
    title: "Segmentation, Feature Extraction and Color Processing",
    summary:
      "Segmentation, feature extraction, edge detection, thresholding, region-based segmentation, object recognition in medical imaging, and color image processing.",
    outcomes: ["CO3"],
    lectures: [
      {
        title: "Lectures 23-24: Segmentation and Thresholding",
        description:
          "Apply edge-based and region-based segmentation. Implement Otsu thresholding for automatic threshold selection. Apply watershed segmentation for touching objects.",
      },
      {
        title: "Lecture 25: Feature Extraction and Color Processing",
        description:
          "Extract texture, shape, and structural features. Process color images in RGB, HSV, and Lab color spaces. Apply color-based segmentation and recognition in medical images.",
      },
    ],
    labs: ["Lab 11"],
    badges: ["CO3", "Lectures 23-25", "Lab 11"],
    keyTerms: [
      "Edge-based segmentation",
      "Otsu thresholding",
      "Region growing",
      "Watershed segmentation",
      "Color spaces: RGB, HSV, Lab",
      "Feature extraction",
    ],
    infograph: [
      {
        node: "1",
        title: "Detect edges",
        description: "Gradient operators locate boundaries between regions.",
      },
      {
        node: "2",
        title: "Threshold",
        description: "Otsu's method selects the optimal threshold automatically.",
      },
      {
        node: "3",
        title: "Grow regions",
        description: "Seeds expand into connected pixels that share similar properties.",
      },
      {
        node: "4",
        title: "Extract features",
        description: "Area, perimeter, texture, and color descriptors characterize regions.",
      },
    ],
    scenarios: [
      {
        title: "Tumor boundary delineation",
        prompt:
          "A pathologist needs to segment tumor regions in histology slides. Compare Otsu thresholding, watershed, and region growing for this application.",
      },
      {
        title: "Fruit sorting by color",
        prompt:
          "A packaging line must sort fruits by ripeness. Design a color-based segmentation pipeline using HSV or Lab color space to classify fruit states.",
      },
    ],
  },
  {
    number: "07",
    slug: "module-7-morphology-recognition",
    title: "Morphological Operations and Object Recognition",
    summary:
      "Erosion, dilation, opening, closing, morphological gradient, top-hat, black-hat, connected components, and shape descriptors for object recognition.",
    outcomes: ["CO3", "CO4"],
    lectures: [
      {
        title: "Lecture 26: Morphological Operations",
        description:
          "Apply erosion, dilation, opening, and closing. Compute morphological gradient, top-hat, and black-hat transforms. Use connected components labeling and analyze shape using descriptors such as area, perimeter, eccentricity, and Hu moments.",
      },
    ],
    labs: ["Lab 12"],
    badges: ["CO3 + CO4", "Lecture 26", "Lab 12"],
    keyTerms: [
      "Erosion and dilation",
      "Opening and closing",
      "Morphological gradient",
      "Top-hat and black-hat transforms",
      "Connected components",
      "Shape descriptors",
    ],
    infograph: [
      {
        node: "1",
        title: "Erode",
        description: "Erosion shrinks foreground objects by removing boundary pixels.",
      },
      {
        node: "2",
        title: "Dilate",
        description: "Dilation expands foreground objects, filling small holes.",
      },
      {
        node: "3",
        title: "Combine",
        description: "Opening and closing remove noise or fill gaps without size change.",
      },
      {
        node: "4",
        title: "Describe",
        description: "Shape descriptors quantify object geometry for recognition.",
      },
    ],
    scenarios: [
      {
        title: "PCB defect detection",
        prompt:
          "A quality control system inspects printed circuit boards for solder bridges and missing components. Propose a morphological pipeline to detect and quantify defects.",
      },
      {
        title: "Cell counting in microscopy",
        prompt:
          "A biologist needs to count cells in a microscopy image where cells touch each other. Explain how morphological operations and watershed segmentation solve the touching-object problem.",
      },
    ],
  },
];

export const cse445Modules: CourseModule[] = [
  {
    number: "01",
    slug: "module-1-introduction",
    title: "Introduction to Computer Vision",
    summary:
      "CV definition, image processing versus CV, tasks, pipeline, applications, and the role of deep learning in modern vision systems.",
    outcomes: ["CO1"],
    lectures: [
      {
        title: "Lectures 1-2: What is Computer Vision?",
        description:
          "Define computer vision and distinguish it from image processing. Identify visual understanding tasks: classification, detection, segmentation, estimation. Survey real-world applications in medicine, autonomous driving, robotics, and surveillance.",
      },
    ],
    labs: [],
    badges: ["CO1", "Lectures 1-2"],
    keyTerms: [
      "Computer vision pipeline",
      "Image classification",
      "Object detection",
      "Image segmentation",
      "Deep learning",
    ],
    infograph: [
      {
        node: "1",
        title: "Sense",
        description: "Cameras and sensors capture raw visual data.",
      },
      {
        node: "2",
        title: "Process",
        description: "Features are extracted from pixels or patches.",
      },
      {
        node: "3",
        title: "Understand",
        description: "Models recognize objects, scenes, and relationships.",
      },
      {
        node: "4",
        title: "Act",
        description: "Decisions drive robot control, alerts, or measurements.",
      },
    ],
    scenarios: [
      {
        title: "Autonomous vehicle perception",
        prompt:
          "Map the CV tasks required for a self-driving car: lane detection, pedestrian detection, traffic sign recognition, and depth estimation. Identify which task is most safety-critical.",
      },
      {
        title: "Medical diagnostic aid",
        prompt:
          "A hospital wants to build a CV assistant for radiology. Outline the full CV pipeline from image acquisition to abnormality detection and the challenges unique to medical imaging.",
      },
    ],
  },
  {
    number: "02",
    slug: "module-2-features",
    title: "Feature Detection and Description",
    summary:
      "Harris, FAST, SIFT, SURF, ORB, local descriptors and robustness to scale, rotation, and illumination changes.",
    outcomes: ["CO2"],
    lectures: [
      {
        title: "Lectures 3-4: Corner and Keypoint Detection",
        description:
          "Understand the Harris corner detector through the structure tensor. Apply FAST for rapid keypoint detection. Analyze scale-space extrema for SIFT keypoint localization.",
      },
      {
        title: "Lecture 5: Descriptors and Robustness",
        description:
          "Compute SIFT descriptors with orientation assignment and gradient histograms. Compare SURF speed improvements. Understand ORB as an efficient binary descriptor alternative.",
      },
    ],
    labs: [],
    badges: ["CO2", "Lectures 3-5"],
    keyTerms: [
      "Harris corner detector",
      "FAST detector",
      "Scale-space and DoG",
      "SIFT descriptor",
      "SURF",
      "ORB",
    ],
    infograph: [
      {
        node: "1",
        title: "Detect",
        description: "Find stable keypoints at corners, blobs, or scale-space extrema.",
      },
      {
        node: "2",
        title: "Orient",
        description: "Assign a canonical orientation for rotation invariance.",
      },
      {
        node: "3",
        title: "Describe",
        description: "Compute a compact descriptor from the local gradient pattern.",
      },
      {
        node: "4",
        title: "Match",
        description: "Compare descriptors across images using distance metrics.",
      },
    ],
    scenarios: [
      {
        title: "Panorama stitching",
        prompt:
          "You need to stitch overlapping drone photos into a panorama. Explain which feature detector and descriptor pair is most suitable and why rotation and scale invariance matter.",
      },
      {
        title: "Low-power embedded device",
        prompt:
          "A mobile AR application must detect features in real time on a low-power SoC. Compare ORB versus SIFT in terms of computation cost and matching accuracy.",
      },
    ],
  },
  {
    number: "03",
    slug: "module-3-camera-geometry",
    title: "Camera Models and Projection Geometry",
    summary:
      "Pinhole camera, projection geometry, intrinsic and extrinsic parameters, coordinate systems, transformations, and homogeneous coordinates.",
    outcomes: ["CO2"],
    lectures: [
      {
        title: "Lectures 6-7: Pinhole Camera and Projection",
        description:
          "Derive the pinhole camera model. Express perspective projection in homogeneous coordinates. Identify intrinsic parameters: focal length, principal point, skew.",
      },
      {
        title: "Lecture 8: Extrinsics and Calibration",
        description:
          "Describe the extrinsic rotation and translation mapping world to camera coordinates. Compute the full 3×4 projection matrix. Outline Zhang's calibration method using a planar checkerboard.",
      },
    ],
    labs: [],
    badges: ["CO2", "Lectures 6-8"],
    keyTerms: [
      "Pinhole camera model",
      "Perspective projection",
      "Intrinsic matrix",
      "Extrinsic parameters",
      "Homogeneous coordinates",
      "Camera calibration",
    ],
    infograph: [
      {
        node: "1",
        title: "World",
        description: "3D world points are described in a global coordinate frame.",
      },
      {
        node: "2",
        title: "Camera",
        description: "Extrinsics (R, t) map world coordinates to camera coordinates.",
      },
      {
        node: "3",
        title: "Image plane",
        description: "Intrinsics project camera coordinates to the 2D image plane.",
      },
      {
        node: "4",
        title: "Pixel",
        description: "Pixel coordinates include discretization and sensor offsets.",
      },
    ],
    scenarios: [
      {
        title: "Surveillance camera calibration",
        prompt:
          "A security team installs a new camera and needs to measure real-world distances from video. Describe the calibration steps and which parameters they need to estimate.",
      },
      {
        title: "AR object placement",
        prompt:
          "An AR app must place a virtual 3D model onto a physical table. Explain how the intrinsic and extrinsic camera parameters allow accurate world-to-image alignment.",
      },
    ],
  },
  {
    number: "04",
    slug: "module-4-matching",
    title: "Feature Matching and Geometric Verification",
    summary:
      "Descriptor matching, distance metrics, RANSAC, homography, image alignment, panorama construction, and calibration.",
    outcomes: ["CO2"],
    lectures: [
      {
        title: "Lectures 9-10: Matching and Outlier Rejection",
        description:
          "Apply nearest-neighbor and ratio-test matching. Understand the impact of outliers. Apply RANSAC to robustly estimate a homography from noisy correspondences.",
      },
      {
        title: "Lecture 11: Homography and Panoramas",
        description:
          "Compute the homography matrix. Apply it to warp and stitch overlapping images. Discuss bundle adjustment for large-scale panorama construction.",
      },
    ],
    labs: [],
    badges: ["CO2", "Lectures 9-11"],
    keyTerms: [
      "Nearest-neighbor matching",
      "Lowe's ratio test",
      "RANSAC",
      "Homography",
      "Image warping",
      "Panorama stitching",
    ],
    infograph: [
      {
        node: "1",
        title: "Extract",
        description: "Detect and describe keypoints in both images.",
      },
      {
        node: "2",
        title: "Match",
        description: "Find candidate correspondences using descriptor distance.",
      },
      {
        node: "3",
        title: "Filter",
        description: "RANSAC eliminates outlier matches using a geometric model.",
      },
      {
        node: "4",
        title: "Warp",
        description: "The homography transforms one image into the reference frame.",
      },
    ],
    scenarios: [
      {
        title: "Document scanner app",
        prompt:
          "A phone-based document scanner must flatten and align a photographed page. Describe how feature matching and homography produce a rectified, top-down document image.",
      },
      {
        title: "Repeated-texture failure",
        prompt:
          "Feature matching fails on images of brick walls because many patches look similar. Explain why RANSAC still finds the correct transformation and what conditions make it fail.",
      },
    ],
  },
  {
    number: "05",
    slug: "module-5-multiple-view",
    title: "Multiple View Geometry",
    summary:
      "Epipolar geometry, fundamental matrix, essential matrix, stereo correspondence, triangulation, and depth estimation.",
    outcomes: ["CO3"],
    lectures: [
      {
        title: "Lecture 12: Epipolar Geometry",
        description:
          "Derive the epipolar constraint. Define the fundamental matrix F and the essential matrix E. Identify epipoles and epipolar lines.",
      },
      {
        title: "Lectures 14-15: Stereo and Depth",
        description:
          "Apply stereo matching to compute a disparity map. Triangulate 3D points from two-view correspondences. Discuss stereo versus monocular depth estimation.",
      },
    ],
    labs: [],
    badges: ["CO3", "Lectures 12, 14-15"],
    keyTerms: [
      "Epipolar constraint",
      "Fundamental matrix",
      "Essential matrix",
      "Stereo matching",
      "Disparity map",
      "Triangulation",
    ],
    infograph: [
      {
        node: "1",
        title: "Two views",
        description: "The same 3D point projects onto two image planes at different positions.",
      },
      {
        node: "2",
        title: "Epipolar lines",
        description: "A point in one image constrains its match to a line in the other.",
      },
      {
        node: "3",
        title: "Disparity",
        description: "The horizontal shift between matched points encodes depth.",
      },
      {
        node: "4",
        title: "3D point",
        description: "Triangulation recovers the 3D world coordinate from two rays.",
      },
    ],
    scenarios: [
      {
        title: "Robot bin-picking depth",
        prompt:
          "A robotic arm must estimate the 3D position of parts in a bin. Compare a stereo camera setup versus a single depth sensor in terms of accuracy and setup complexity.",
      },
      {
        title: "Structure from motion pipeline",
        prompt:
          "You have 50 unordered photos of a building. Describe how epipolar geometry, feature matching, triangulation, and bundle adjustment reconstruct the 3D structure.",
      },
    ],
  },
  {
    number: "06",
    slug: "module-6-motion",
    title: "Motion Analysis",
    summary:
      "Optical flow, sparse and dense motion, motion fields, background subtraction, and temporal consistency.",
    outcomes: ["CO3"],
    lectures: [
      {
        title: "Lectures 16-17: Optical Flow and Motion Fields",
        description:
          "Derive the optical flow constraint equation. Apply Lucas-Kanade sparse optical flow. Compute dense flow with Farneback's method. Use background subtraction for moving object detection.",
      },
    ],
    labs: [],
    badges: ["CO3", "Lectures 16-17"],
    keyTerms: [
      "Optical flow constraint",
      "Lucas-Kanade flow",
      "Dense optical flow",
      "Background subtraction",
      "MOG2 background model",
      "Motion vector field",
    ],
    infograph: [
      {
        node: "1",
        title: "Constrain",
        description: "The optical flow equation relates intensity change to motion.",
      },
      {
        node: "2",
        title: "Sparse",
        description: "Lucas-Kanade estimates flow at detected keypoints.",
      },
      {
        node: "3",
        title: "Dense",
        description: "Farneback computes a flow vector for every pixel.",
      },
      {
        node: "4",
        title: "Background",
        description: "Background subtraction isolates moving foreground objects.",
      },
    ],
    scenarios: [
      {
        title: "Speed estimation from video",
        prompt:
          "A traffic monitoring system estimates vehicle speed from a fixed overhead camera. Explain how optical flow magnitude and camera calibration convert pixel motion to physical speed.",
      },
      {
        title: "Crowd density estimation",
        prompt:
          "A stadium security team monitors crowd density and movement direction. Discuss how dense optical flow aggregated over regions estimates crowd flow patterns.",
      },
    ],
  },
  {
    number: "07",
    slug: "module-7-detection-recognition",
    title: "Object Detection and Recognition",
    summary:
      "Sliding window, HOG+SVM, region proposals, YOLO, Faster R-CNN, SSD, and an introduction to self-supervised learning.",
    outcomes: ["CO3"],
    lectures: [
      {
        title: "Lectures 18-19: Modern Object Detection",
        description:
          "Review sliding window and HOG+SVM detectors. Understand region-based detectors: R-CNN, Fast R-CNN, Faster R-CNN with RPN. Study single-stage detectors: YOLO and SSD. Introduce DETR as an end-to-end transformer detector.",
      },
    ],
    labs: [],
    badges: ["CO3", "Lectures 18-19"],
    keyTerms: [
      "HOG + SVM",
      "Region proposal network",
      "Faster R-CNN",
      "YOLO anchor-free detection",
      "SSD multi-scale",
      "DETR transformer detector",
    ],
    infograph: [
      {
        node: "1",
        title: "Propose",
        description: "Region proposal networks generate candidate object locations.",
      },
      {
        node: "2",
        title: "Extract",
        description: "RoI pooling extracts a fixed-size feature for each proposal.",
      },
      {
        node: "3",
        title: "Classify",
        description: "A classifier and regressor assign class and refine box coordinates.",
      },
      {
        node: "4",
        title: "Suppress",
        description: "Non-maximum suppression removes duplicate detections.",
      },
    ],
    scenarios: [
      {
        title: "Drone-based wildfire detection",
        prompt:
          "An unmanned aerial vehicle must detect smoke and fire in real time at 30 fps on embedded hardware. Compare YOLO versus Faster R-CNN for speed-accuracy trade-offs.",
      },
      {
        title: "Retail shelf monitoring",
        prompt:
          "A grocery store needs to detect out-of-stock items on shelves. Explain how a fine-tuned object detector handles densely packed items and partial occlusions.",
      },
    ],
  },
  {
    number: "09",
    slug: "module-9-tracking",
    title: "Object Tracking",
    summary:
      "Tracking-by-detection, Kalman filter, IoU association, SORT, DeepSORT, ByteTrack, and MOT evaluation metrics.",
    outcomes: ["CO3"],
    lectures: [
      {
        title: "Lectures 20-21: Multi-Object Tracking",
        description:
          "Implement tracking-by-detection with IoU association. Apply the Kalman filter for motion prediction. Understand SORT, DeepSORT (appearance features), and ByteTrack (low-score box recovery). Evaluate using MOTA, IDF1, and HOTA.",
      },
    ],
    labs: [],
    badges: ["CO3", "Lectures 20-21"],
    keyTerms: [
      "Tracking-by-detection",
      "Kalman filter",
      "IoU association",
      "SORT",
      "DeepSORT",
      "MOTA, IDF1, HOTA",
    ],
    infograph: [
      {
        node: "1",
        title: "Detect",
        description: "A detector produces bounding boxes and scores per frame.",
      },
      {
        node: "2",
        title: "Predict",
        description: "The Kalman filter predicts each track's position in the next frame.",
      },
      {
        node: "3",
        title: "Associate",
        description: "Hungarian algorithm matches predictions to detections by IoU.",
      },
      {
        node: "4",
        title: "Update",
        description: "Matched tracks are updated; unmatched tracks age and are deleted.",
      },
    ],
    scenarios: [
      {
        title: "Pedestrian tracking in crowds",
        prompt:
          "A surveillance camera tracks pedestrians in a crowded train station. Analyze how DeepSORT's appearance embedding handles ID switches during occlusion compared to SORT.",
      },
      {
        title: "Sports player tracking",
        prompt:
          "A broadcast analytics system tracks all players on a football field. Discuss ByteTrack's low-score box recovery and why it reduces missed detections during fast movement.",
      },
    ],
  },
  {
    number: "10",
    slug: "module-10-advances",
    title: "Advances in Computer Vision",
    summary:
      "Autonomous driving, medical vision, robotics vision, surveillance analytics, agricultural vision, and emerging frontiers.",
    outcomes: ["CO4"],
    lectures: [
      {
        title: "Lectures 22-24: Applied Computer Vision Frontiers",
        description:
          "Survey complete CV systems: autonomous driving sensor fusion, medical image analysis pipelines, robot grasping and manipulation, intelligent video analytics, crop disease detection, and emerging areas including foundation models and multimodal vision-language models.",
      },
    ],
    labs: [],
    badges: ["CO4", "Lectures 22-24"],
    keyTerms: [
      "Sensor fusion",
      "Medical image analysis",
      "Robot vision",
      "Foundation models",
      "Vision-language models",
      "Precision agriculture",
    ],
    infograph: [
      {
        node: "1",
        title: "Autonomous",
        description: "Self-driving stacks fuse camera, LiDAR, and radar for scene understanding.",
      },
      {
        node: "2",
        title: "Medical",
        description: "CV models assist diagnosis in radiology, pathology, and surgical guidance.",
      },
      {
        node: "3",
        title: "Robotics",
        description: "Vision guides manipulation, navigation, and human-robot interaction.",
      },
      {
        node: "4",
        title: "Foundation",
        description: "Large pretrained models like SAM and CLIP generalize across tasks.",
      },
    ],
    scenarios: [
      {
        title: "Multi-modal driving safety",
        prompt:
          "Design a perception module for a Level 3 autonomous vehicle that must reliably operate in rain, fog, and night conditions. Discuss sensor modalities and fusion strategies.",
      },
      {
        title: "Crop disease early warning",
        prompt:
          "A precision agriculture company wants to detect wheat rust disease from drone imagery before it spreads. Outline a CV pipeline from image capture to actionable field alerts.",
      },
    ],
  },
];

export const cse438CourseInfo = {
  title: "CSE438 Digital Image Processing",
  code: "CSE438",
  description:
    "A 4-credit undergraduate course on how digital images are formed, represented, enhanced, filtered, restored, segmented, and analyzed for real-life engineering problems.",
  credits: "3 + 1",
  contact: "5 hrs/week",
  instructor: "Dr. Rifat",
  instructorFull: "Dr. Mohammad Rifat Ahmmad Rashid, Room 646.",
  tools: "Python",
  toolsFull: "NumPy, OpenCV, SciPy, scikit-image, PyWavelets, Matplotlib.",
  objective:
    "This course introduces fundamental concepts and techniques of digital image processing and their applications in real-life problems. It covers image formation, human visual perception, two-dimensional data representation, spatial and frequency domain processing, filtering, enhancement, Fourier transform techniques, color image processing, segmentation, and morphology.",
  outcomes: [
    "CO1: Explain image processing basics, sampling, quantization, color representation, gray-level transformations, and histogram equalization.",
    "CO2: Apply filtering methods in spatial and frequency domains.",
    "CO3: Model restoration, extract regions of interest, use segmentation, apply morphology, and recognize shapes.",
    "CO4: Demonstrate hands-on labs, communicate concepts, solve real-world problems, and write application reports.",
  ],
  assessment: [
    { item: "Class participation", marks: 5 },
    { item: "Class test", marks: 10 },
    { item: "Midterm exam", marks: 30 },
    { item: "Final exam", marks: 35 },
    { item: "Term project", marks: 15 },
    { item: "Laboratory performance and lab exam", marks: 5 },
  ],
};

export const cse445CourseInfo = {
  title: "CSE445 Computer Vision",
  code: "CSE445",
  description:
    "A 4-credit undergraduate course on deep learning for visual understanding — classification, detection, segmentation, vision transformers, and self-supervised representation learning.",
  credits: "3 + 1",
  contact: "5 hrs/week",
  prerequisite: "CSE246 Algorithms",
  instructor: "Dr. Rifat",
  instructorFull: "Dr. Mohammad Rifat Ahmmad Rashid.",
  objective:
    "This course covers fundamental and advanced topics in computer vision, from classical feature-based methods to deep learning pipelines for image classification, object detection, semantic segmentation, 3D geometry, and motion analysis.",
  outcomes: [
    "CO1: Explain fundamental concepts, visual structure, applications, and challenges.",
    "CO2: Apply feature-based and geometry-based methods for correspondences and spatial relationships.",
    "CO3: Interpret motion, 3D vision, recognition, and learning-based pipelines.",
    "CO4: Design, implement, and document complete vision systems.",
  ],
  assessment: [
    { item: "Class participation", marks: 5 },
    { item: "Class test / quiz", marks: 10 },
    { item: "Midterm assessment", marks: 30 },
    { item: "Final exam", marks: 35 },
    { item: "Laboratory performance", marks: 10 },
    { item: "Mini project", marks: 10 },
  ],
};
