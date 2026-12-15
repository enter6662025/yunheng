window.zhidaReplayData={
  "source": "simulation",
  "slo": 0.95,
  "deadline": 8,
  "horizon": 56,
  "initial_at": 21,
  "replan_at": 29,
  "budget": {
    "peak_cores": 1.0,
    "core_seconds": 16.0,
    "activation_delay": 2,
    "duration": 16,
    "granularity": 0.5,
    "service_limit": 1.0,
    "host_limit": 1.0
  },
  "services": {
    "request": "算力申请 API",
    "placement": "资源放置评估",
    "status": "实例状态查询",
    "flavors": "实例规格查询"
  },
  "policies": {
    "none": "不干预",
    "backlog": "按积压分配",
    "once": "双层一次性分配",
    "feedback": "云衡反馈重规划"
  },
  "cases": [
    {
      "id": "mixed-1",
      "profile": "mixed",
      "label": "混合流量",
      "source": "simulation",
      "fault_start": 11,
      "fault_end": 32,
      "trace_sha256": "004792956f76e03c8df0df29bdf96e3341885f83c59fd3c2438523a5de3da3d3",
      "traffic_seed": 25021,
      "sensor_seed": 39521,
      "requests_by_route": [
        322,
        103,
        344,
        94
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 863,
          "failed": 91,
          "failed_by_route": [
            52,
            39,
            0,
            0
          ],
          "successful": 772,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 126.971749,
          "adjustments": 0,
          "hop_timeouts": 198,
          "retry_attempts": 159,
          "critical_rate": 0.8385093167701864,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 863,
          "failed": 69,
          "failed_by_route": [
            32,
            37,
            0,
            0
          ],
          "successful": 794,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 15.05,
          "total_cpu_work_core_seconds": 137.852705,
          "adjustments": 1,
          "hop_timeouts": 185,
          "retry_attempts": 148,
          "critical_rate": 0.9006211180124224,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 863,
          "failed": 73,
          "failed_by_route": [
            35,
            38,
            0,
            0
          ],
          "successful": 790,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 15.434478,
          "total_cpu_work_core_seconds": 136.133617,
          "adjustments": 1,
          "hop_timeouts": 186,
          "retry_attempts": 148,
          "critical_rate": 0.8913043478260869,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        },
        "feedback": {
          "requests": 863,
          "failed": 73,
          "failed_by_route": [
            35,
            38,
            0,
            0
          ],
          "successful": 790,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 15.434478,
          "total_cpu_work_core_seconds": 136.133617,
          "adjustments": 1,
          "hop_timeouts": 186,
          "retry_attempts": 148,
          "critical_rate": 0.8913043478260869,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:placement": false,
            "cpu:flavors": false,
            "errors:request": false,
            "errors:status": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:placement": false,
            "cpu:status": false,
            "errors:placement": false
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:request": false,
            "cpu:placement": false,
            "cpu:flavors": false,
            "errors:flavors": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:request": false,
            "cpu:placement": true,
            "cpu:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:request": false,
            "cpu:placement": true,
            "cpu:status": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9882090334299878,
          "meets_slo": true,
          "failures": 21.66208526609694
        },
        "backlog_score": {
          "rate": 0.9901925605165319,
          "meets_slo": true,
          "failures": 23.049843634163658
        },
        "posterior": {
          "healthy": 0.3036491385433346,
          "placement": 0.18072135677401838,
          "status": 0.21198036613931212,
          "flavors": 0.3036491385433349
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9708262237792533,
          "meets_slo": true,
          "failures": 61.109514776285096
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9708262237792533,
          "meets_slo": true,
          "failures": 61.109514776285096
        },
        "posterior": {
          "healthy": 0.010364229164432852,
          "placement": 0.9826956200672525,
          "status": 0.001307417526775029,
          "flavors": 0.0056327332415396026
        },
        "fresh": 6,
        "reason": "gain",
        "harm": 0.001307417526775029,
        "expected_gain": 1.3454865259128326,
        "critical_gain": 0.0,
        "risk_metric": "total"
      }
    },
    {
      "id": "apply-1",
      "profile": "apply",
      "label": "申请偏重",
      "source": "simulation",
      "fault_start": 11,
      "fault_end": 32,
      "trace_sha256": "79cb4193265c727c196c0c393a4de62335fe97cf759aa5d584841b3e536f4e5b",
      "traffic_seed": 25005,
      "sensor_seed": 39505,
      "requests_by_route": [
        373,
        62,
        239,
        106
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 780,
          "failed": 75,
          "failed_by_route": [
            53,
            22,
            0,
            0
          ],
          "successful": 705,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 5,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 125.499906,
          "adjustments": 0,
          "hop_timeouts": 222,
          "retry_attempts": 200,
          "critical_rate": 0.8579088471849866,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 780,
          "failed": 33,
          "failed_by_route": [
            25,
            8,
            0,
            0
          ],
          "successful": 747,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 137.465776,
          "adjustments": 1,
          "hop_timeouts": 158,
          "retry_attempts": 150,
          "critical_rate": 0.9329758713136729,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 780,
          "failed": 40,
          "failed_by_route": [
            32,
            8,
            0,
            0
          ],
          "successful": 740,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 14.911244,
          "total_cpu_work_core_seconds": 134.620091,
          "adjustments": 1,
          "hop_timeouts": 174,
          "retry_attempts": 166,
          "critical_rate": 0.9142091152815014,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        },
        "feedback": {
          "requests": 780,
          "failed": 40,
          "failed_by_route": [
            32,
            8,
            0,
            0
          ],
          "successful": 740,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 14.911244,
          "total_cpu_work_core_seconds": 134.620091,
          "adjustments": 1,
          "hop_timeouts": 174,
          "retry_attempts": 166,
          "critical_rate": 0.9142091152815014,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:placement": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:placement": false,
            "cpu:flavors": false,
            "errors:placement": false
          }
        },
        {
          "time": 21,
          "signals": {
            "errors:flavors": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:placement": true,
            "cpu:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:placement": true,
            "errors:placement": true,
            "errors:status": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9797029702970297,
          "meets_slo": true,
          "failures": 16.375000000000004
        },
        "backlog_score": {
          "rate": 0.9811881188118812,
          "meets_slo": true,
          "failures": 17.625000000000004
        },
        "posterior": {
          "healthy": 0.24999999999999978,
          "placement": 0.25000000000000006,
          "status": 0.25000000000000006,
          "flavors": 0.25000000000000006
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9674399762213349,
          "meets_slo": true,
          "failures": 52.43407361089348
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9674399762213349,
          "meets_slo": true,
          "failures": 52.43407361089348
        },
        "posterior": {
          "healthy": 0.001991256672771791,
          "placement": 0.996943988116122,
          "status": 6.10732582481406e-05,
          "flavors": 0.0010036819528581795
        },
        "fresh": 7,
        "reason": "gain",
        "harm": 3.4563437360211436e-05,
        "expected_gain": 0.5312231789553721,
        "critical_gain": 0.002271055487215512,
        "risk_metric": "total"
      }
    },
    {
      "id": "query-1",
      "profile": "query",
      "label": "查询偏重",
      "source": "simulation",
      "fault_start": 11,
      "fault_end": 32,
      "trace_sha256": "fb508ccc6cb230e653f0e1e34493254125b5df4ad50ad41dad3abd52360fcca1",
      "traffic_seed": 25009,
      "sensor_seed": 39509,
      "requests_by_route": [
        214,
        51,
        446,
        114
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 825,
          "failed": 26,
          "failed_by_route": [
            15,
            7,
            4,
            0
          ],
          "successful": 799,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 120.1983,
          "adjustments": 0,
          "hop_timeouts": 184,
          "retry_attempts": 173,
          "critical_rate": 0.9299065420560748,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 825,
          "failed": 5,
          "failed_by_route": [
            2,
            3,
            0,
            0
          ],
          "successful": 820,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 14.735,
          "total_cpu_work_core_seconds": 130.501967,
          "adjustments": 1,
          "hop_timeouts": 86,
          "retry_attempts": 83,
          "critical_rate": 0.9906542056074766,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 825,
          "failed": 5,
          "failed_by_route": [
            2,
            3,
            0,
            0
          ],
          "successful": 820,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 14.735,
          "total_cpu_work_core_seconds": 130.501967,
          "adjustments": 1,
          "hop_timeouts": 86,
          "retry_attempts": 83,
          "critical_rate": 0.9906542056074766,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "feedback": {
          "requests": 825,
          "failed": 5,
          "failed_by_route": [
            2,
            3,
            0,
            0
          ],
          "successful": 820,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 14.735,
          "total_cpu_work_core_seconds": 130.501967,
          "adjustments": 1,
          "hop_timeouts": 86,
          "retry_attempts": 83,
          "critical_rate": 0.9906542056074766,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:request": false,
            "errors:request": false
          }
        },
        {
          "time": 14,
          "signals": {
            "errors:status": false,
            "errors:flavors": true
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:status": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:request": false,
            "errors:status": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9947655994718281,
          "meets_slo": true,
          "failures": 6.963218210208852
        },
        "backlog_score": {
          "rate": 0.9947655994718281,
          "meets_slo": true,
          "failures": 6.963218210208852
        },
        "posterior": {
          "healthy": 0.32391611689458855,
          "placement": 0.32314066001252995,
          "status": 0.029027106198292858,
          "flavors": 0.3239161168945886
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9944954313995571,
          "meets_slo": true,
          "failures": 3.175413531888238
        },
        "candidate": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "keep_score": {
          "rate": 0.9944954313995571,
          "meets_slo": true,
          "failures": 3.175413531888238
        },
        "posterior": {
          "healthy": 0.3922460253626573,
          "placement": 0.39130698632148897,
          "status": 0.0032698006187575047,
          "flavors": 0.21317718769709632
        },
        "fresh": 3,
        "reason": "gain",
        "harm": 0.04954111740398631,
        "expected_gain": 0.1764166574713979,
        "critical_gain": -0.003387426831041762,
        "risk_metric": "total"
      }
    },
    {
      "id": "mixed-2",
      "profile": "mixed",
      "label": "混合流量",
      "source": "simulation",
      "fault_start": 13,
      "fault_end": 36,
      "trace_sha256": "e0efde2a1aff5d90de8b169720cf63f6eac4243e628e994718dd158eff767973",
      "traffic_seed": 25045,
      "sensor_seed": 39545,
      "requests_by_route": [
        288,
        110,
        400,
        117
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 915,
          "failed": 75,
          "failed_by_route": [
            38,
            35,
            2,
            0
          ],
          "successful": 840,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 131.140494,
          "adjustments": 0,
          "hop_timeouts": 243,
          "retry_attempts": 206,
          "critical_rate": 0.8680555555555556,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 915,
          "failed": 27,
          "failed_by_route": [
            9,
            18,
            0,
            0
          ],
          "successful": 888,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 146.003797,
          "adjustments": 1,
          "hop_timeouts": 185,
          "retry_attempts": 167,
          "critical_rate": 0.96875,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 915,
          "failed": 27,
          "failed_by_route": [
            9,
            18,
            0,
            0
          ],
          "successful": 888,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 146.003797,
          "adjustments": 1,
          "hop_timeouts": 185,
          "retry_attempts": 167,
          "critical_rate": 0.96875,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "feedback": {
          "requests": 915,
          "failed": 27,
          "failed_by_route": [
            9,
            18,
            0,
            0
          ],
          "successful": 888,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 146.003797,
          "adjustments": 1,
          "hop_timeouts": 185,
          "retry_attempts": 167,
          "critical_rate": 0.96875,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:placement": true,
            "cpu:flavors": false,
            "errors:request": true,
            "errors:flavors": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:placement": false,
            "errors:request": false,
            "errors:status": false
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:flavors": false,
            "errors:status": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:flavors": false,
            "errors:request": true,
            "errors:status": false,
            "errors:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:placement": false,
            "cpu:status": false,
            "errors:request": false,
            "errors:flavors": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9814259967066592,
          "meets_slo": true,
          "failures": 26.191844028112367
        },
        "backlog_score": {
          "rate": 0.9814259967066592,
          "meets_slo": true,
          "failures": 26.191844028112367
        },
        "posterior": {
          "healthy": 0.3347402791327375,
          "placement": 0.33474027913273713,
          "status": 0.1485953769884725,
          "flavors": 0.18192406474605283
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.989633598750175,
          "meets_slo": true,
          "failures": 14.059568970956997
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.989633598750175,
          "meets_slo": true,
          "failures": 14.059568970956997
        },
        "posterior": {
          "healthy": 0.3599410354251316,
          "placement": 0.4435290109228006,
          "status": 0.007604566233233776,
          "flavors": 0.188925387418834
        },
        "fresh": 8,
        "reason": "keep",
        "harm": 0,
        "expected_gain": 0.0,
        "critical_gain": 0.0,
        "risk_metric": "total"
      }
    },
    {
      "id": "apply-2",
      "profile": "apply",
      "label": "申请偏重",
      "source": "simulation",
      "fault_start": 13,
      "fault_end": 36,
      "trace_sha256": "07e25e60efe57fdc74868294269f74322b8a18eabc401744c3be47cc47217865",
      "traffic_seed": 25029,
      "sensor_seed": 39529,
      "requests_by_route": [
        396,
        50,
        262,
        110
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 818,
          "failed": 84,
          "failed_by_route": [
            66,
            18,
            0,
            0
          ],
          "successful": 734,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 128.954299,
          "adjustments": 0,
          "hop_timeouts": 237,
          "retry_attempts": 219,
          "critical_rate": 0.8333333333333334,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 818,
          "failed": 42,
          "failed_by_route": [
            28,
            14,
            0,
            0
          ],
          "successful": 776,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 143.753871,
          "adjustments": 1,
          "hop_timeouts": 202,
          "retry_attempts": 188,
          "critical_rate": 0.9292929292929293,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 818,
          "failed": 54,
          "failed_by_route": [
            38,
            16,
            0,
            0
          ],
          "successful": 764,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 15.083086,
          "total_cpu_work_core_seconds": 139.821726,
          "adjustments": 1,
          "hop_timeouts": 205,
          "retry_attempts": 189,
          "critical_rate": 0.9040404040404041,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        },
        "feedback": {
          "requests": 818,
          "failed": 54,
          "failed_by_route": [
            38,
            16,
            0,
            0
          ],
          "successful": 764,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 15.083086,
          "total_cpu_work_core_seconds": 139.821726,
          "adjustments": 1,
          "hop_timeouts": 205,
          "retry_attempts": 189,
          "critical_rate": 0.9040404040404041,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:placement": false,
            "errors:placement": false,
            "errors:status": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:placement": false,
            "errors:status": false,
            "errors:flavors": false
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:placement": false,
            "cpu:status": false,
            "cpu:flavors": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:request": false,
            "cpu:status": false,
            "errors:request": true,
            "errors:placement": true,
            "errors:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:request": false,
            "cpu:placement": true,
            "errors:flavors": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9763805011333022,
          "meets_slo": true,
          "failures": 24.411275588438194
        },
        "backlog_score": {
          "rate": 0.9777379435969055,
          "meets_slo": true,
          "failures": 25.050011647061485
        },
        "posterior": {
          "healthy": 0.35652745955510606,
          "placement": 0.2742033776478706,
          "status": 0.1737969397983168,
          "flavors": 0.19547222299870654
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9719017962103004,
          "meets_slo": true,
          "failures": 56.39365358923272
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9719017962103004,
          "meets_slo": true,
          "failures": 56.39365358923272
        },
        "posterior": {
          "healthy": 0.0026073409778320485,
          "placement": 0.9958526180349379,
          "status": 0.0001105221005547382,
          "flavors": 0.0014295188866754788
        },
        "fresh": 8,
        "reason": "gain",
        "harm": 8.289157541605369e-05,
        "expected_gain": 0.6220486894450303,
        "critical_gain": 0.001960339799281452,
        "risk_metric": "total"
      }
    },
    {
      "id": "query-2",
      "profile": "query",
      "label": "查询偏重",
      "source": "simulation",
      "fault_start": 13,
      "fault_end": 36,
      "trace_sha256": "bdb7090d2e0708dd8a77e94fe4ec9d0a67e04e3286629247ecb65dc08fa25753",
      "traffic_seed": 25033,
      "sensor_seed": 39533,
      "requests_by_route": [
        232,
        60,
        442,
        111
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 845,
          "failed": 50,
          "failed_by_route": [
            28,
            18,
            4,
            0
          ],
          "successful": 795,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 123.513511,
          "adjustments": 0,
          "hop_timeouts": 261,
          "retry_attempts": 239,
          "critical_rate": 0.8793103448275862,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 845,
          "failed": 13,
          "failed_by_route": [
            4,
            8,
            1,
            0
          ],
          "successful": 832,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 136.62946,
          "adjustments": 1,
          "hop_timeouts": 171,
          "retry_attempts": 162,
          "critical_rate": 0.9827586206896551,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 845,
          "failed": 21,
          "failed_by_route": [
            11,
            10,
            0,
            0
          ],
          "successful": 824,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 132.301227,
          "adjustments": 1,
          "hop_timeouts": 101,
          "retry_attempts": 91,
          "critical_rate": 0.9525862068965517,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        },
        "feedback": {
          "requests": 845,
          "failed": 21,
          "failed_by_route": [
            11,
            10,
            0,
            0
          ],
          "successful": 824,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 132.301227,
          "adjustments": 1,
          "hop_timeouts": 101,
          "retry_attempts": 91,
          "critical_rate": 0.9525862068965517,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:request": false,
            "errors:request": false,
            "errors:status": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:request": false,
            "cpu:placement": true,
            "cpu:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:request": false,
            "cpu:status": false,
            "errors:status": false
          }
        },
        {
          "time": 25,
          "signals": {
            "errors:request": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:flavors": false,
            "errors:flavors": true
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9616858576775746,
          "meets_slo": true,
          "failures": 22.446203997576298
        },
        "backlog_score": {
          "rate": 0.9843615745622755,
          "meets_slo": true,
          "failures": 27.48758348496359
        },
        "posterior": {
          "healthy": 0.033786846796586514,
          "placement": 0.9289224710008444,
          "status": 0.00350383540598272,
          "flavors": 0.03378684679658651
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.9945605029619254,
          "meets_slo": true,
          "failures": 12.76410544426757
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9945605029619254,
          "meets_slo": true,
          "failures": 12.76410544426757
        },
        "posterior": {
          "healthy": 0.0594246242552531,
          "placement": 0.8928893794737811,
          "status": 0.006162578701301337,
          "flavors": 0.04152341756966445
        },
        "fresh": 3,
        "reason": "gain",
        "harm": 0.006162578701301337,
        "expected_gain": 0.5326989638117308,
        "critical_gain": 0.0041405126707732,
        "risk_metric": "total"
      }
    },
    {
      "id": "mixed-3",
      "profile": "mixed",
      "label": "混合流量",
      "source": "simulation",
      "fault_start": 12,
      "fault_end": 38,
      "trace_sha256": "b732856e5a899c9ce0706a75eea991c62a6d8ebec89627df1dc411dda0632c02",
      "traffic_seed": 25069,
      "sensor_seed": 39569,
      "requests_by_route": [
        311,
        95,
        356,
        105
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 867,
          "failed": 140,
          "failed_by_route": [
            101,
            39,
            0,
            0
          ],
          "successful": 727,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 126.529109,
          "adjustments": 0,
          "hop_timeouts": 264,
          "retry_attempts": 225,
          "critical_rate": 0.6752411575562701,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 867,
          "failed": 110,
          "failed_by_route": [
            71,
            39,
            0,
            0
          ],
          "successful": 757,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 142.529109,
          "adjustments": 1,
          "hop_timeouts": 264,
          "retry_attempts": 225,
          "critical_rate": 0.7717041800643086,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 867,
          "failed": 110,
          "failed_by_route": [
            71,
            39,
            0,
            0
          ],
          "successful": 757,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 142.529109,
          "adjustments": 1,
          "hop_timeouts": 264,
          "retry_attempts": 225,
          "critical_rate": 0.7717041800643086,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "feedback": {
          "requests": 867,
          "failed": 110,
          "failed_by_route": [
            71,
            39,
            0,
            0
          ],
          "successful": 757,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 142.529109,
          "adjustments": 1,
          "hop_timeouts": 264,
          "retry_attempts": 225,
          "critical_rate": 0.7717041800643086,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:request": false,
            "cpu:status": false,
            "errors:status": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:flavors": true
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:request": false,
            "cpu:status": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:request": false,
            "errors:request": true,
            "errors:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:request": false,
            "cpu:status": false,
            "cpu:flavors": false,
            "errors:flavors": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9836559029486716,
          "meets_slo": true,
          "failures": 28.048146430868396
        },
        "backlog_score": {
          "rate": 0.9836559029486716,
          "meets_slo": true,
          "failures": 28.048146430868396
        },
        "posterior": {
          "healthy": 0.2945529578481159,
          "placement": 0.29455295784811614,
          "status": 0.11634112645565181,
          "flavors": 0.29455295784811614
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9724481007009395,
          "meets_slo": true,
          "failures": 54.98121873863167
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9724481007009395,
          "meets_slo": true,
          "failures": 54.98121873863167
        },
        "posterior": {
          "healthy": 0.09161199336157054,
          "placement": 0.8532201073257438,
          "status": 0.0053787724857450765,
          "flavors": 0.04978912682694055
        },
        "fresh": 7,
        "reason": "keep",
        "harm": 0,
        "expected_gain": 0.0,
        "critical_gain": 0.0,
        "risk_metric": "total"
      }
    },
    {
      "id": "apply-3",
      "profile": "apply",
      "label": "申请偏重",
      "source": "simulation",
      "fault_start": 12,
      "fault_end": 38,
      "trace_sha256": "76e33c0b2af2cc8b29375b0ffb3db44ed941c91bd373895b6b94cbd0b38925b9",
      "traffic_seed": 25053,
      "sensor_seed": 39553,
      "requests_by_route": [
        377,
        61,
        263,
        112
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 813,
          "failed": 109,
          "failed_by_route": [
            87,
            22,
            0,
            0
          ],
          "successful": 704,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 131.031945,
          "adjustments": 0,
          "hop_timeouts": 219,
          "retry_attempts": 197,
          "critical_rate": 0.7692307692307693,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 813,
          "failed": 80,
          "failed_by_route": [
            60,
            20,
            0,
            0
          ],
          "successful": 733,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 147.031945,
          "adjustments": 1,
          "hop_timeouts": 215,
          "retry_attempts": 195,
          "critical_rate": 0.8408488063660478,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 813,
          "failed": 80,
          "failed_by_route": [
            60,
            20,
            0,
            0
          ],
          "successful": 733,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 147.031945,
          "adjustments": 1,
          "hop_timeouts": 215,
          "retry_attempts": 195,
          "critical_rate": 0.8408488063660478,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "feedback": {
          "requests": 813,
          "failed": 80,
          "failed_by_route": [
            60,
            20,
            0,
            0
          ],
          "successful": 733,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 147.031945,
          "adjustments": 1,
          "hop_timeouts": 215,
          "retry_attempts": 195,
          "critical_rate": 0.8408488063660478,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "cpu:placement": false,
            "errors:request": false,
            "errors:placement": false
          }
        },
        {
          "time": 14,
          "signals": {
            "errors:request": false,
            "errors:placement": false
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:request": false,
            "cpu:placement": true,
            "errors:status": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:request": false,
            "cpu:status": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:request": true,
            "cpu:placement": true,
            "errors:placement": true
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9437683528650695,
          "meets_slo": false,
          "failures": 41.67847364924008
        },
        "backlog_score": {
          "rate": 0.9437683528650695,
          "meets_slo": false,
          "failures": 41.67847364924008
        },
        "posterior": {
          "healthy": 0.08905822104825938,
          "placement": 0.7328253368552216,
          "status": 0.08905822104825951,
          "flavors": 0.08905822104825951
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.9753609385512029,
          "meets_slo": true,
          "failures": 46.342484606095724
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9753609385512029,
          "meets_slo": true,
          "failures": 46.342484606095724
        },
        "posterior": {
          "healthy": 0.00567522921971632,
          "placement": 0.9881560433675485,
          "status": 0.0004934981930188122,
          "flavors": 0.00567522921971634
        },
        "fresh": 5,
        "reason": "keep",
        "harm": 0,
        "expected_gain": 0.0,
        "critical_gain": 0.0,
        "risk_metric": "total"
      }
    },
    {
      "id": "query-3",
      "profile": "query",
      "label": "查询偏重",
      "source": "simulation",
      "fault_start": 12,
      "fault_end": 38,
      "trace_sha256": "c26d79a4bfbc9af3a78c1b3f9ec03dcd59e2c20cd6ede54107d8e7d0244ad8cd",
      "traffic_seed": 25057,
      "sensor_seed": 39557,
      "requests_by_route": [
        216,
        60,
        410,
        120
      ],
      "healthy_rate": 1.0,
      "arms": {
        "none": {
          "requests": 806,
          "failed": 85,
          "failed_by_route": [
            58,
            27,
            0,
            0
          ],
          "successful": 721,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 0.0,
          "extra_used_core_seconds": 0.0,
          "total_cpu_work_core_seconds": 118.005501,
          "adjustments": 0,
          "hop_timeouts": 177,
          "retry_attempts": 150,
          "critical_rate": 0.7314814814814815,
          "allocation": [
            0,
            0,
            0,
            0
          ]
        },
        "backlog": {
          "requests": 806,
          "failed": 53,
          "failed_by_route": [
            29,
            24,
            0,
            0
          ],
          "successful": 753,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 134.005501,
          "adjustments": 1,
          "hop_timeouts": 173,
          "retry_attempts": 149,
          "critical_rate": 0.8657407407407407,
          "allocation": [
            0.0,
            1.0,
            0.0,
            0.0
          ]
        },
        "once": {
          "requests": 806,
          "failed": 53,
          "failed_by_route": [
            29,
            24,
            0,
            0
          ],
          "successful": 753,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 15.96,
          "total_cpu_work_core_seconds": 131.957705,
          "adjustments": 1,
          "hop_timeouts": 159,
          "retry_attempts": 135,
          "critical_rate": 0.8657407407407407,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        },
        "feedback": {
          "requests": 806,
          "failed": 48,
          "failed_by_route": [
            25,
            23,
            0,
            0
          ],
          "successful": 758,
          "p99_seconds": 8,
          "recovery_seconds_after_fault_end": 4,
          "extra_granted_core_seconds": 16.0,
          "extra_used_core_seconds": 16.0,
          "total_cpu_work_core_seconds": 133.257207,
          "adjustments": 2,
          "hop_timeouts": 160,
          "retry_attempts": 137,
          "critical_rate": 0.8842592592592593,
          "allocation": [
            0.0,
            0.5,
            0.5,
            0.0
          ]
        }
      },
      "alert_windows": [
        {
          "time": 7,
          "signals": {
            "errors:request": false,
            "errors:status": false,
            "errors:flavors": false
          }
        },
        {
          "time": 14,
          "signals": {
            "cpu:status": true,
            "cpu:flavors": false,
            "errors:flavors": false
          }
        },
        {
          "time": 21,
          "signals": {
            "cpu:request": false,
            "cpu:placement": false,
            "cpu:status": false,
            "cpu:flavors": false,
            "errors:status": false,
            "errors:flavors": false
          }
        },
        {
          "time": 25,
          "signals": {
            "cpu:request": false,
            "cpu:status": true,
            "cpu:flavors": false,
            "errors:request": false,
            "errors:status": false,
            "errors:flavors": false
          }
        },
        {
          "time": 29,
          "signals": {
            "cpu:request": false,
            "cpu:placement": false,
            "cpu:flavors": false,
            "errors:placement": true,
            "errors:status": false
          }
        }
      ],
      "initial": {
        "allocation": [
          0.0,
          0.5,
          0.5,
          0.0
        ],
        "score": {
          "rate": 0.986123427035884,
          "meets_slo": true,
          "failures": 9.92347662891827
        },
        "backlog_score": {
          "rate": 0.99418079198279,
          "meets_slo": true,
          "failures": 11.625357994400803
        },
        "posterior": {
          "healthy": 0.3663185087373345,
          "placement": 0.5317860864958052,
          "status": 0.07004162139839644,
          "flavors": 0.03185378336846391
        }
      },
      "feedback": {
        "allocation": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "score": {
          "rate": 0.976235443963815,
          "meets_slo": true,
          "failures": 20.92957175204234
        },
        "candidate": [
          0.0,
          1.0,
          0.0,
          0.0
        ],
        "keep_score": {
          "rate": 0.9728767200440342,
          "meets_slo": true,
          "failures": 22.96712947528934
        },
        "posterior": {
          "healthy": 0.209987638084274,
          "placement": 0.7859413972287055,
          "status": 0.003995507673176588,
          "flavors": 7.545701384385809e-05
        },
        "fresh": 11,
        "reason": "move",
        "harm": 0.003995507673176588,
        "expected_gain": 2.0375577232470015,
        "critical_gain": 0.0033587239197807595,
        "risk_metric": "total"
      }
    }
  ],
  "aggregates": {
    "mixed": {
      "cases": 3,
      "wins": 0,
      "ties": 2,
      "losses": 1,
      "policies": {
        "none": {
          "failed": 306,
          "failed_by_route": [
            191,
            113,
            2,
            0
          ],
          "critical_slo_met": 0
        },
        "backlog": {
          "failed": 206,
          "failed_by_route": [
            112,
            94,
            0,
            0
          ],
          "critical_slo_met": 1
        },
        "once": {
          "failed": 210,
          "failed_by_route": [
            115,
            95,
            0,
            0
          ],
          "critical_slo_met": 1
        },
        "feedback": {
          "failed": 210,
          "failed_by_route": [
            115,
            95,
            0,
            0
          ],
          "critical_slo_met": 1
        }
      }
    },
    "apply": {
      "cases": 3,
      "wins": 0,
      "ties": 1,
      "losses": 2,
      "policies": {
        "none": {
          "failed": 268,
          "failed_by_route": [
            206,
            62,
            0,
            0
          ],
          "critical_slo_met": 0
        },
        "backlog": {
          "failed": 155,
          "failed_by_route": [
            113,
            42,
            0,
            0
          ],
          "critical_slo_met": 0
        },
        "once": {
          "failed": 174,
          "failed_by_route": [
            130,
            44,
            0,
            0
          ],
          "critical_slo_met": 0
        },
        "feedback": {
          "failed": 174,
          "failed_by_route": [
            130,
            44,
            0,
            0
          ],
          "critical_slo_met": 0
        }
      }
    },
    "query": {
      "cases": 3,
      "wins": 1,
      "ties": 1,
      "losses": 1,
      "policies": {
        "none": {
          "failed": 161,
          "failed_by_route": [
            101,
            52,
            8,
            0
          ],
          "critical_slo_met": 0
        },
        "backlog": {
          "failed": 71,
          "failed_by_route": [
            35,
            35,
            1,
            0
          ],
          "critical_slo_met": 2
        },
        "once": {
          "failed": 79,
          "failed_by_route": [
            42,
            37,
            0,
            0
          ],
          "critical_slo_met": 2
        },
        "feedback": {
          "failed": 74,
          "failed_by_route": [
            38,
            36,
            0,
            0
          ],
          "critical_slo_met": 2
        }
      }
    }
  }
};
