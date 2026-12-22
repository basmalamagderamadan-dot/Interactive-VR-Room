# Interactive-VR-Room
Interactive 3D Interior Room
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Virtual Room with A-Frame</title>
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
</head>
<body>
<a-scene background="color: #D9E8F0">
<a-box position="0 -0.05 -2" width="5" height="0.1" depth="4" color="#D8C2A8"></a-box>
<a-box position="0 1.5 -4" width="5" height="3" depth="0.1" color="#E7DFD2"></a-box>
<a-box position="-2.5 1.5 -2" width="0.1" height="3" depth="4" color="#C5D0C9"></a-box>
<a-box position="2.5 1.5 -2" width="0.1" height="3" depth="4" color="#C5D0C9"></a-box>
<a-entity id="chair" position="0 0 -2">
<a-box position="0 0.5 0" width="1" height="0.1" depth="1" color="#D94B45"></a-box>
<a-box position="0 1 -0.45" width="1" height="1" depth="0.1" color="#D94B45"></a-box>
<a-box position="-0.4 0.25 -0.4" width="0.1" height="0.5" depth="0.1" color="#C93F39"></a-box>
<a-box position="0.4 0.25 -0.4" width="0.1" height="0.5" depth="0.1" color="#C93F39"></a-box>
<a-box position="-0.4 0.25 0.4" width="0.1" height="0.5" depth="0.1" color="#C93F39"></a-box>
<a-box position="0.4 0.25 0.4" width="0.1" height="0.5" depth="0.1" color="#C93F39"></a-box>
</a-entity>
<a-camera position="0 1.6 0" look-controls wasd-controls="acceleration: 18"></a-camera>
</a-scene>
</body>
</html>
