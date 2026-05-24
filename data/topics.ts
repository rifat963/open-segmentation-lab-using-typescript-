export const cvTopics = [
  {
    kicker: "Start here",
    title: "Semantic Segmentation",
    href: "/semantic",
    featured: true,
    description:
      "Pixel-wise classification using encoder-decoder architectures, multiscale context, and semantic metrics. The foundation of all dense prediction tasks.",
    bullets: [
      "Class label for every pixel (no instance identity)",
      "FCN, U-Net, DeepLab, SegFormer, Mask2Former",
      "mIoU, Dice score, pixel accuracy",
      "PyTorch code templates included",
    ],
  },
  {
    kicker: "Localization",
    title: "Object Detection",
    href: "/object-detection",
    featured: false,
    description:
      "Detect and localize multiple objects in a single image using bounding boxes, class labels, and confidence scores.",
    bullets: [
      "Faster R-CNN, YOLO, RetinaNet, DETR",
      "Anchor-based and anchor-free detection",
      "mAP@0.5 and COCO mAP",
    ],
  },
  {
    kicker: "Video understanding",
    title: "Object Tracking",
    href: "/tracking",
    featured: false,
    description:
      "Follow objects across video frames by combining detections, motion models, appearance features, and identity association.",
    bullets: [
      "Single-object and multi-object tracking",
      "KCF, SORT, DeepSORT, ByteTrack",
      "MOTA, IDF1, HOTA, identity switches",
    ],
  },
  {
    kicker: "Object masks",
    title: "Instance Segmentation",
    href: "/instance",
    featured: false,
    description:
      "Object proposals, mask heads, real-time pipelines, and instance-level evaluation using Mask AP.",
    bullets: [
      "Separate binary mask per object",
      "Mask R-CNN, YOLACT, YOLO Seg",
      "Mask AP and IoU per instance",
    ],
  },
  {
    kicker: "Unified scene map",
    title: "Panoptic Segmentation",
    href: "/panoptic",
    featured: false,
    description:
      "Unified scene understanding that assigns every pixel a semantic label and, for countable objects, an instance identity.",
    bullets: [
      "Things (countable) and stuff (uncountable) classes",
      "Complete pixel assignment — no unlabeled pixels",
      "Panoptic Quality (PQ) evaluation",
    ],
  },
  {
    kicker: "Low annotation setup",
    title: "Self-Supervised Segmentation",
    href: "/ssl-segmentation",
    featured: false,
    description:
      "Representation learning, pseudo-mask generation, and low-annotation segmentation workflows using pretrained encoders.",
    bullets: [
      "Contrastive and masked pretraining",
      "Pseudo-mask generation with DINO and SAM",
      "Fine-tuning and semi-supervised strategies",
    ],
  },
];

export const appAreas = [
  {
    title: "Medical Imaging",
    description:
      "Organ delineation, tumor measurement, cell counting, and lesion tracking in MRI, CT, and pathology slides.",
  },
  {
    title: "Precision Agriculture",
    description:
      "Crop-versus-weed separation, canopy area measurement, disease detection, and yield estimation from drone imagery.",
  },
  {
    title: "Autonomous Driving",
    description:
      "Road, lane, sidewalk, pedestrian, and obstacle labeling to enable real-time planning decisions in self-driving stacks.",
  },
  {
    title: "Remote Sensing",
    description:
      "Land-cover mapping, building and road extraction, flood detection, and deforestation monitoring from satellite imagery.",
  },
];
