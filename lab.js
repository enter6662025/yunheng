window.zhidaReplayLab={
  "source": "linux_docker",
  "profile": "mixed",
  "traffic_seed": 25021,
  "trace_sha256": "004792956f76e03c8df0df29bdf96e3341885f83c59fd3c2438523a5de3da3d3",
  "tick_seconds": 0.5,
  "request_deadline_seconds": 4.0,
  "extra_cap_cores": 0.15,
  "nominal_extra_cap_core_seconds": 1.2,
  "completed": true,
  "arms": {
    "none": {
      "requests": 863,
      "failed": 394,
      "routes": {
        "request": {
          "requests": 322,
          "failed": 185
        },
        "placement": {
          "requests": 103,
          "failed": 46
        },
        "status": {
          "requests": 344,
          "failed": 163
        },
        "flavors": {
          "requests": 94,
          "failed": 0
        }
      },
      "p99_success_seconds": 3.8252255999998397,
      "process_cpu_core_seconds": {
        "request": 0.442942,
        "placement": 10.319383,
        "status": null,
        "flavors": 0.666324
      },
      "granted_extra_core_seconds": 0.0,
      "observations": [
        {
          "tick": 7,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "cpu:placement": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 2,
              "cpu": 0.520813849,
              "throttled": 29
            },
            "placement": {
              "active": 0,
              "cpu": 1.145100469,
              "throttled": 38
            },
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.45948237,
              "throttled": 47
            }
          }
        },
        {
          "tick": 14,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 13,
              "cpu": 0.572228711,
              "throttled": 36
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.543232117,
              "throttled": 57
            }
          }
        },
        {
          "tick": 21,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": false,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.617532202,
              "throttled": 42
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.614424514,
              "throttled": 74
            }
          }
        },
        {
          "tick": 25,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 5,
              "cpu": 0.640233849,
              "throttled": 45
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.660457506,
              "throttled": 79
            }
          }
        },
        {
          "tick": 29,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.660882856,
              "throttled": 50
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.69630004,
              "throttled": 84
            }
          }
        }
      ],
      "decisions": [],
      "quota_events": [],
      "base_caps_restored": true
    },
    "backlog": {
      "requests": 863,
      "failed": 464,
      "routes": {
        "request": {
          "requests": 322,
          "failed": 229
        },
        "placement": {
          "requests": 103,
          "failed": 57
        },
        "status": {
          "requests": 344,
          "failed": 178
        },
        "flavors": {
          "requests": 94,
          "failed": 0
        }
      },
      "p99_success_seconds": 3.9231646000000637,
      "process_cpu_core_seconds": {
        "request": 0.458998,
        "placement": 10.081169,
        "status": null,
        "flavors": 0.693818
      },
      "granted_extra_core_seconds": 1.192275,
      "observations": [
        {
          "tick": 7,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "cpu:placement": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 2,
              "cpu": 0.521640183,
              "throttled": 42
            },
            "placement": {
              "active": 0,
              "cpu": 1.42355984,
              "throttled": 58
            },
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.56522245,
              "throttled": 69
            }
          }
        },
        {
          "tick": 14,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 13,
              "cpu": 0.580042674,
              "throttled": 52
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.654794294,
              "throttled": 84
            }
          }
        },
        {
          "tick": 21,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": false,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.650435875,
              "throttled": 60
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.728859331,
              "throttled": 96
            }
          }
        },
        {
          "tick": 25,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 5,
              "cpu": 0.675125376,
              "throttled": 62
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.772125623,
              "throttled": 101
            }
          }
        },
        {
          "tick": 29,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.695713056,
              "throttled": 65
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.809544574,
              "throttled": 111
            }
          }
        }
      ],
      "decisions": [
        {
          "tick": 21,
          "allocation": [
            1.0,
            0.0,
            0.0,
            0.0
          ]
        }
      ],
      "quota_events": [
        {
          "service": "request",
          "extra_cores": 0.15,
          "elapsed_seconds": 11.6704
        },
        {
          "service": "request",
          "extra_cores": 0.0,
          "elapsed_seconds": 19.6189
        }
      ],
      "base_caps_restored": true
    },
    "once": {
      "requests": 863,
      "failed": 418,
      "routes": {
        "request": {
          "requests": 322,
          "failed": 205
        },
        "placement": {
          "requests": 103,
          "failed": 46
        },
        "status": {
          "requests": 344,
          "failed": 167
        },
        "flavors": {
          "requests": 94,
          "failed": 0
        }
      },
      "p99_success_seconds": 3.765587099999948,
      "process_cpu_core_seconds": {
        "request": 0.456032,
        "placement": 10.406243,
        "status": null,
        "flavors": 0.67818
      },
      "granted_extra_core_seconds": 1.201755,
      "observations": [
        {
          "tick": 7,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "cpu:placement": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 4,
              "cpu": 0.515049688,
              "throttled": 38
            },
            "placement": {
              "active": 0,
              "cpu": 2.091366574,
              "throttled": 61
            },
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.530872297,
              "throttled": 60
            }
          }
        },
        {
          "tick": 14,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "errors:placement": false,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 12,
              "cpu": 0.567854793,
              "throttled": 48
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.618829461,
              "throttled": 72
            }
          }
        },
        {
          "tick": 21,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": false,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.628447761,
              "throttled": 54
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.691275831,
              "throttled": 83
            }
          }
        },
        {
          "tick": 25,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 18,
              "cpu": 0.649464169,
              "throttled": 58
            },
            "placement": null,
            "status": {
              "active": 7,
              "cpu": 4.812345936,
              "throttled": 151
            },
            "flavors": {
              "active": 0,
              "cpu": 0.733983782,
              "throttled": 90
            }
          }
        },
        {
          "tick": 29,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.668896273,
              "throttled": 60
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.77017305,
              "throttled": 95
            }
          }
        }
      ],
      "decisions": [
        {
          "tick": 21,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        }
      ],
      "quota_events": [
        {
          "service": "placement",
          "extra_cores": 0.075,
          "elapsed_seconds": 11.6028
        },
        {
          "service": "status",
          "extra_cores": 0.075,
          "elapsed_seconds": 11.6899
        },
        {
          "service": "placement",
          "extra_cores": 0.0,
          "elapsed_seconds": 19.6054
        },
        {
          "service": "status",
          "extra_cores": 0.0,
          "elapsed_seconds": 19.7107
        }
      ],
      "base_caps_restored": true
    },
    "feedback": {
      "requests": 863,
      "failed": 427,
      "routes": {
        "request": {
          "requests": 322,
          "failed": 202
        },
        "placement": {
          "requests": 103,
          "failed": 54
        },
        "status": {
          "requests": 344,
          "failed": 171
        },
        "flavors": {
          "requests": 94,
          "failed": 0
        }
      },
      "p99_success_seconds": 3.8724626000000626,
      "process_cpu_core_seconds": {
        "request": 0.400891,
        "placement": 10.364581,
        "status": null,
        "flavors": 0.684699
      },
      "granted_extra_core_seconds": 1.156088,
      "observations": [
        {
          "tick": 7,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "cpu:placement": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 3,
              "cpu": 0.679725808,
              "throttled": 47
            },
            "placement": {
              "active": 0,
              "cpu": 1.547905148,
              "throttled": 64
            },
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.596994115,
              "throttled": 75
            }
          }
        },
        {
          "tick": 14,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "errors:placement": false,
            "errors:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 14,
              "cpu": 0.737695103,
              "throttled": 57
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.691420088,
              "throttled": 92
            }
          }
        },
        {
          "tick": 21,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": false,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.789025436,
              "throttled": 67
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.763974782,
              "throttled": 107
            }
          }
        },
        {
          "tick": 25,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 15,
              "cpu": 0.818125781,
              "throttled": 73
            },
            "placement": null,
            "status": null,
            "flavors": {
              "active": 0,
              "cpu": 0.805623627,
              "throttled": 114
            }
          }
        },
        {
          "tick": 29,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          },
          "metrics": {
            "request": {
              "active": 8,
              "cpu": 0.837894042,
              "throttled": 79
            },
            "placement": null,
            "status": {
              "active": 6,
              "cpu": 5.624543853,
              "throttled": 178
            },
            "flavors": {
              "active": 0,
              "cpu": 0.841669615,
              "throttled": 119
            }
          }
        }
      ],
      "decisions": [
        {
          "tick": 21,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        },
        {
          "tick": 29,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ],
          "reason": "keep",
          "harm": 0,
          "expected_gain": 0.0,
          "critical_gain": 0.0,
          "risk_metric": "total"
        }
      ],
      "quota_events": [
        {
          "service": "placement",
          "extra_cores": 0.075,
          "elapsed_seconds": 11.9152
        },
        {
          "service": "status",
          "extra_cores": 0.075,
          "elapsed_seconds": 12.0167
        },
        {
          "service": "placement",
          "extra_cores": 0.0,
          "elapsed_seconds": 19.6184
        },
        {
          "service": "status",
          "extra_cores": 0.0,
          "elapsed_seconds": 19.728
        }
      ],
      "base_caps_restored": true
    }
  }
};
