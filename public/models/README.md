# 3D Model Placement Guide

## How to add your custom 3D model

1. **Format**: Your model MUST be in `.glb` format (binary glTF).
   - If you have a `.gltf`, convert it to `.glb` using [gltf.report](https://gltf.report/) or [gltf-pipeline](https://github.com/CesiumGS/gltf-pipeline).
   - If you have `.fbx` or `.obj`, convert in Blender: File → Export → glTF 2.0 (.glb)

2. **Filename**: Name it exactly `hero-model.glb`

3. **Drop it here**: Place the file in this folder:
   ```
   public/models/hero-model.glb
   ```

4. **That's it!** The website will automatically load and display your model.
   - The model rotates and moves across the viewport as the user scrolls.
   - If the file is missing, a fallback procedural shape is shown instead.

## Recommended model specs
- **Polygon count**: Under 100k faces for smooth web performance
- **File size**: Under 5MB for fast loading
- **Textures**: Baked into the GLB (embedded textures work best)
- **Scale**: The model is auto-scaled, but ideally use a model ~2 units tall

## Where to find free GLB models
- [Sketchfab](https://sketchfab.com/search?type=models&q=free&formats=glb)
- [Poly Pizza](https://poly.pizza/)
- [Kenney Assets](https://kenney.nl/assets)
- [Ready Player Me](https://readyplayer.me/) (for avatars)
