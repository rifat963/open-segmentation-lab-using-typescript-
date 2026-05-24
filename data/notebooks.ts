export const cse438Notebooks = [
  {
    title: "Concrete Crack Segmentation with U-Net",
    description:
      "A complete U-Net pipeline for crack detection in concrete images with dataset loading, augmentation, encoder-decoder architecture, mixed-precision training, IoU and Dice evaluation, and prediction visualization.",
    topBadges: ["Segmentation Practice", "U-Net", "PyTorch", "Binary Segmentation"],
    bottomBadges: ["BCE Loss", "AdamW", "AMP Training", "mIoU, Dice, F1"],
    notebookHref: "/notebooks/cse438-unet-crack-segmentation",
    kaggleHref: "https://www.kaggle.com/",
  },
  {
    title: "Concrete Crack Segmentation with DeepLabV3",
    description:
      "A DeepLabV3 pipeline using a ResNet-50 backbone and atrous spatial pyramid pooling for concrete crack segmentation with IoU, Dice, prediction visualization, and overlay analysis.",
    topBadges: ["Segmentation Practice", "DeepLabV3", "ResNet-50", "Binary Segmentation"],
    bottomBadges: ["ASPP", "Dilated Convolutions", "BCE Loss", "AdamW", "IoU, Dice, F1"],
    notebookHref: "/notebooks/cse438-deeplabv3-crack-segmentation",
    kaggleHref: "https://www.kaggle.com/",
  },
  {
    title: "Concrete Crack Segmentation with SegFormer",
    description:
      "A transformer-based segmentation notebook that fine-tunes SegFormer for concrete crack segmentation with preprocessing, pretrained encoder use, binary mask training, and prediction overlays.",
    topBadges: ["Segmentation Practice", "SegFormer", "Transformer", "Binary Segmentation"],
    bottomBadges: ["Mix Transformer", "Hugging Face", "BCE Loss", "AdamW", "IoU, Dice, F1"],
    notebookHref: "/notebooks/cse438-segformer-crack-segmentation",
    kaggleHref: "https://www.kaggle.com/",
  },
];
