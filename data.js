var APP_DATA = {
  "scenes": [
    {
      "id": "0-living-room",
      "name": "living room",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.04608087596532684,
        "pitch": 0.02948798276493747,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 1.0197813042618833,
          "pitch": 0.07219117058367885,
          "rotation": 0,
          "target": "1-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-kitchen",
      "name": "kitchen",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.05499462645549791,
        "pitch": -0.03491381096842616,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -0.41246864787714976,
          "pitch": 0.11461854170194741,
          "rotation": 0,
          "target": "0-living-room"
        },
        {
          "yaw": 0.36978831505981447,
          "pitch": 0.11862477569057717,
          "rotation": 0,
          "target": "2-bedroom"
        },
        {
          "yaw": 1.1290923116317089,
          "pitch": 0.17802053944443408,
          "rotation": 0,
          "target": "3-bedroom2"
        },
        {
          "yaw": 1.6650519857448565,
          "pitch": 0.10735249935075863,
          "rotation": 0,
          "target": "4-bedroom3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-bedroom",
      "name": "bedroom",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.5210482494457302,
        "pitch": 0.04409696214032621,
        "fov": 1.2655823404247044
      },
      "linkHotspots": [
        {
          "yaw": 2.7791323612229597,
          "pitch": 0.157552460684947,
          "rotation": 0,
          "target": "1-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bedroom2",
      "name": "bedroom2",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9174189506275958,
          "pitch": 0.09676194693918205,
          "rotation": 0,
          "target": "1-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bedroom3",
      "name": "bedroom3",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5717154900642925,
          "pitch": 0.09394382683212044,
          "rotation": 0,
          "target": "1-kitchen"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
