var APP_DATA = {
  "scenes": [
    {
      "id": "0-journey-wall",
      "name": "JOURNEY WALL",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.01998258354706195,
          "pitch": 0.349181950258151,
          "rotation": 0,
          "target": "2-display-wall"
        },
        {
          "yaw": 2.7448271787630807,
          "pitch": 0.3465157609293641,
          "rotation": 0.7853981633974483,
          "target": "1-vr-zone"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-vr-zone",
      "name": "VR ZONE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.6391737508032493,
          "pitch": 0.35221023026809206,
          "rotation": 7.0685834705770345,
          "target": "0-journey-wall"
        },
        {
          "yaw": 2.1869283273485003,
          "pitch": 0.24517001126992533,
          "rotation": 0,
          "target": "2-display-wall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-display-wall",
      "name": "DISPLAY WALL",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.8355561323629042,
          "pitch": 0.2700901735222967,
          "rotation": 0.7853981633974483,
          "target": "1-vr-zone"
        },
        {
          "yaw": 1.122745061407608,
          "pitch": 0.4772232236517482,
          "rotation": 5.497787143782138,
          "target": "0-journey-wall"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "NTPC 360° PRESENTATION",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
