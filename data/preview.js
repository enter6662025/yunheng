window.zhidaPreviewData={
  "summary": {
    "experiment": "synthetic V0.1 and initial V0.2",
    "route_order": [
      "order",
      "inventory",
      "payment",
      "catalog"
    ],
    "budget": {
      "peak_cores": 1.0,
      "core_seconds": 16.0,
      "activation_delay": 2,
      "duration": 16,
      "granularity": 0.5,
      "service_limit": 1.0,
      "host_limit": 1.0
    },
    "decision_at": 15,
    "arrival_horizon": 56,
    "scenario_inputs": [
      {
        "name": "balanced",
        "services": [
          {
            "name": "order",
            "host": 0,
            "cpu_limit": 1.1,
            "fixed_share": 0.75,
            "cpu_per_request": 0.075
          },
          {
            "name": "inventory",
            "host": 1,
            "cpu_limit": 1.55,
            "fixed_share": 1.0,
            "cpu_per_request": 0.105
          },
          {
            "name": "payment",
            "host": 1,
            "cpu_limit": 1.15,
            "fixed_share": 0.8,
            "cpu_per_request": 0.115
          },
          {
            "name": "catalog",
            "host": 0,
            "cpu_limit": 0.65,
            "fixed_share": 0.45,
            "cpu_per_request": 0.07
          }
        ],
        "host_cpu": [
          1.2,
          1.8
        ],
        "routes": [
          [
            0,
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            3
          ]
        ],
        "rates": [
          5.5,
          2.0,
          6.5,
          2.0
        ],
        "fault_service": 1,
        "fault_start": 12,
        "fault_end": 33,
        "fault_multiplier": 4.0,
        "hop_timeout": 3,
        "deadline": 8,
        "retry_backoff": 1,
        "max_retries": 1
      },
      {
        "name": "call_heavy",
        "services": [
          {
            "name": "order",
            "host": 0,
            "cpu_limit": 1.1,
            "fixed_share": 0.75,
            "cpu_per_request": 0.075
          },
          {
            "name": "inventory",
            "host": 1,
            "cpu_limit": 1.55,
            "fixed_share": 1.0,
            "cpu_per_request": 0.105
          },
          {
            "name": "payment",
            "host": 1,
            "cpu_limit": 1.15,
            "fixed_share": 0.8,
            "cpu_per_request": 0.115
          },
          {
            "name": "catalog",
            "host": 0,
            "cpu_limit": 0.65,
            "fixed_share": 0.45,
            "cpu_per_request": 0.07
          }
        ],
        "host_cpu": [
          1.2,
          1.8
        ],
        "routes": [
          [
            0,
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            3
          ]
        ],
        "rates": [
          7.0,
          1.0,
          4.5,
          2.0
        ],
        "fault_service": 1,
        "fault_start": 12,
        "fault_end": 36,
        "fault_multiplier": 4.4,
        "hop_timeout": 3,
        "deadline": 8,
        "retry_backoff": 1,
        "max_retries": 1
      },
      {
        "name": "contention_heavy",
        "services": [
          {
            "name": "order",
            "host": 0,
            "cpu_limit": 1.1,
            "fixed_share": 0.75,
            "cpu_per_request": 0.075
          },
          {
            "name": "inventory",
            "host": 1,
            "cpu_limit": 1.55,
            "fixed_share": 1.0,
            "cpu_per_request": 0.105
          },
          {
            "name": "payment",
            "host": 1,
            "cpu_limit": 1.15,
            "fixed_share": 0.8,
            "cpu_per_request": 0.115
          },
          {
            "name": "catalog",
            "host": 0,
            "cpu_limit": 0.65,
            "fixed_share": 0.45,
            "cpu_per_request": 0.07
          }
        ],
        "host_cpu": [
          1.2,
          1.8
        ],
        "routes": [
          [
            0,
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            3
          ]
        ],
        "rates": [
          4.0,
          2.0,
          7.8,
          2.0
        ],
        "fault_service": 1,
        "fault_start": 12,
        "fault_end": 30,
        "fault_multiplier": 3.4,
        "hop_timeout": 3,
        "deadline": 8,
        "retry_backoff": 1,
        "max_retries": 1
      }
    ],
    "evaluation_seeds": [
      5100,
      5101,
      5102,
      5103,
      5104,
      5105,
      5106,
      5107
    ],
    "mechanisms": {
      "healthy": {
        "requests": 907,
        "failed": 0,
        "failed_by_route": [
          0,
          0,
          0,
          0
        ],
        "successful": 907,
        "p99_seconds": 3,
        "recovery_seconds_after_fault_end": 4,
        "extra_granted_core_seconds": 0.0,
        "extra_used_core_seconds": 0.0,
        "total_cpu_work_core_seconds": 117.69,
        "adjustments": 0,
        "hop_timeouts": 0,
        "retry_attempts": 0
      },
      "healthy_fixed_host_shares": {
        "requests": 907,
        "failed": 5,
        "failed_by_route": [
          0,
          0,
          5,
          0
        ],
        "successful": 902,
        "p99_seconds": 7,
        "recovery_seconds_after_fault_end": 4,
        "extra_granted_core_seconds": 0.0,
        "extra_used_core_seconds": 0.0,
        "total_cpu_work_core_seconds": 119.74,
        "adjustments": 0,
        "hop_timeouts": 101,
        "retry_attempts": 96
      },
      "coupled_fault": {
        "requests": 907,
        "failed": 84,
        "failed_by_route": [
          40,
          36,
          8,
          0
        ],
        "successful": 823,
        "p99_seconds": 8,
        "recovery_seconds_after_fault_end": 4,
        "extra_granted_core_seconds": 0.0,
        "extra_used_core_seconds": 0.0,
        "total_cpu_work_core_seconds": 129.836743,
        "adjustments": 0,
        "hop_timeouts": 312,
        "retry_attempts": 268
      },
      "fixed_host_shares": {
        "requests": 907,
        "failed": 81,
        "failed_by_route": [
          40,
          36,
          5,
          0
        ],
        "successful": 826,
        "p99_seconds": 8,
        "recovery_seconds_after_fault_end": 4,
        "extra_granted_core_seconds": 0.0,
        "extra_used_core_seconds": 0.0,
        "total_cpu_work_core_seconds": 130.495,
        "adjustments": 0,
        "hop_timeouts": 321,
        "retry_attempts": 280
      },
      "without_order_inventory_call": {
        "requests": 907,
        "failed": 0,
        "failed_by_route": [
          0,
          0,
          0,
          0
        ],
        "successful": 907,
        "p99_seconds": 3,
        "recovery_seconds_after_fault_end": 4,
        "extra_granted_core_seconds": 0.0,
        "extra_used_core_seconds": 0.0,
        "total_cpu_work_core_seconds": 100.365,
        "adjustments": 0,
        "hop_timeouts": 0,
        "retry_attempts": 0
      },
      "without_retries": {
        "requests": 907,
        "failed": 117,
        "failed_by_route": [
          61,
          41,
          15,
          0
        ],
        "successful": 790,
        "p99_seconds": 4,
        "recovery_seconds_after_fault_end": 4,
        "extra_granted_core_seconds": 0.0,
        "extra_used_core_seconds": 0.0,
        "total_cpu_work_core_seconds": 124.838839,
        "adjustments": 0,
        "hop_timeouts": 117,
        "retry_attempts": 0
      }
    },
    "summary": [
      {
        "policy": "no_action",
        "runs": 24,
        "failed_total": 1720,
        "mean_run_p99_seconds": 8,
        "mean_recovery_seconds": 4.291666666666667,
        "recovery_uncensored_runs": 24,
        "mean_extra_granted_core_seconds": 0.0,
        "mean_extra_used_core_seconds": 0.0,
        "mean_adjustments": 0,
        "mean_planning_ms": 0.028125
      },
      {
        "policy": "threshold",
        "runs": 24,
        "failed_total": 853,
        "mean_run_p99_seconds": 7.708333333333333,
        "mean_recovery_seconds": 4.166666666666667,
        "recovery_uncensored_runs": 24,
        "mean_extra_granted_core_seconds": 16.0,
        "mean_extra_used_core_seconds": 15.935289333333333,
        "mean_adjustments": 1,
        "mean_planning_ms": 0.035791666666666666
      },
      {
        "policy": "call_only_plan",
        "runs": 24,
        "failed_total": 861,
        "mean_run_p99_seconds": 7.833333333333333,
        "mean_recovery_seconds": 4,
        "recovery_uncensored_runs": 24,
        "mean_extra_granted_core_seconds": 16.0,
        "mean_extra_used_core_seconds": 15.920480708333333,
        "mean_adjustments": 1,
        "mean_planning_ms": 31.194791666666667
      },
      {
        "policy": "coupled_plan",
        "runs": 24,
        "failed_total": 856,
        "mean_run_p99_seconds": 7.708333333333333,
        "mean_recovery_seconds": 4.166666666666667,
        "recovery_uncensored_runs": 24,
        "mean_extra_granted_core_seconds": 16.0,
        "mean_extra_used_core_seconds": 15.954686833333334,
        "mean_adjustments": 1,
        "mean_planning_ms": 32.570166666666665
      }
    ],
    "paired_coupled_vs_call_only": {
      "coupled_fewer": 3,
      "ties": 20,
      "coupled_more": 1,
      "coupled_minus_call_only_failed": -5
    }
  },
  "runs": [
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "96",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.03"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "55",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.036"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "55",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.402"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "55",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.301"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "96",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.026"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "61",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.036"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "61",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.816"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "61",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.623"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "39",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.027"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "4",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.035"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "4",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "27.511"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "4",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.062"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "72",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.027"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "37",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.035"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "37",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.178"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "37",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.001"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "89",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.026"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "55",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.034"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "55",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.429"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "55",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "31.027"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "77",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "42",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "42",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.232"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "42",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "32.501"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "76",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.029"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "42",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.032"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "42",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.938"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "42",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "31.857"
    },
    {
      "scenario": "balanced",
      "policy": "no_action",
      "failed": "70",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.028"
    },
    {
      "scenario": "balanced",
      "policy": "threshold",
      "failed": "35",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "balanced",
      "policy": "call_only_plan",
      "failed": "35",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.138"
    },
    {
      "scenario": "balanced",
      "policy": "coupled_plan",
      "failed": "35",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "31.833"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "101",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.029"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "67",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.037"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "67",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.324"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "67",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.955"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "106",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.027"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "73",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "73",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.149"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "73",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.493"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "68",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "32",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "32",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "27.874"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "32",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.875"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "99",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "63",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "63",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.34"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "63",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.293"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "95",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.027"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "61",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "61",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "27.776"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "61",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.443"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "105",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.026"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "69",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.034"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "69",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.549"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "69",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "30.797"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "109",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "72",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.032"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "72",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "27.037"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "72",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.381"
    },
    {
      "scenario": "call_heavy",
      "policy": "no_action",
      "failed": "86",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.026"
    },
    {
      "scenario": "call_heavy",
      "policy": "threshold",
      "failed": "52",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "call_heavy",
      "policy": "call_only_plan",
      "failed": "52",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.02"
    },
    {
      "scenario": "call_heavy",
      "policy": "coupled_plan",
      "failed": "52",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.107"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "44",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "0",
      "p99_seconds": "7",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.032"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "4",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "27.824"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "0",
      "p99_seconds": "7",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.316"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "60",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "7",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "16",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "7",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.032"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "10",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "15.67971",
      "planning_ms": "28.012"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "16",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "7",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "29.634"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "15",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.025"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "0",
      "p99_seconds": "4",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "14.446944",
      "planning_ms": "0.032"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "0",
      "p99_seconds": "4",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "14.981244",
      "planning_ms": "28.316"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "0",
      "p99_seconds": "4",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "14.981244",
      "planning_ms": "27.609"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "30",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.024"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "0",
      "p99_seconds": "7",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.032"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "0",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "15.89079",
      "planning_ms": "28.052"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "0",
      "p99_seconds": "7",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "28.533"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "52",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.026"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "8",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.033"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "13",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "41.606"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "8",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "46.762"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "52",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.041"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "3",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.052"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "6",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "15.93124",
      "planning_ms": "45.059"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "6",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "15.93124",
      "planning_ms": "45.693"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "49",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "8",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.041"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "6",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "5",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.052"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "8",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "15.784257",
      "planning_ms": "44.293"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "6",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "5",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "45.385"
    },
    {
      "scenario": "contention_heavy",
      "policy": "no_action",
      "failed": "34",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "0.0",
      "planning_ms": "0.04"
    },
    {
      "scenario": "contention_heavy",
      "policy": "threshold",
      "failed": "0",
      "p99_seconds": "7",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "0.052"
    },
    {
      "scenario": "contention_heavy",
      "policy": "call_only_plan",
      "failed": "0",
      "p99_seconds": "8",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "15.824296",
      "planning_ms": "44.8"
    },
    {
      "scenario": "contention_heavy",
      "policy": "coupled_plan",
      "failed": "0",
      "p99_seconds": "7",
      "recovery_seconds_after_fault_end": "4",
      "extra_used_core_seconds": "16.0",
      "planning_ms": "45.203"
    }
  ],
  "feedback": {
    "experiment": "synthetic V0.3/V0.4 with held-out fault timings and request seeds",
    "initial_at": 21,
    "replan_at": 29,
    "sample_fraction": 0.42,
    "sensor_error_rate": 0.08,
    "forecast_seeds": [
      18101,
      18113
    ],
    "max_harm_probability": 0.2,
    "min_expected_gain": 2.0,
    "min_fresh_signals": 3,
    "cases": 24,
    "fault_labels": [
      "healthy",
      "inventory",
      "payment",
      "catalog"
    ],
    "inference": {
      "initial_probabilities": {
        "correct": 9,
        "brier": 0.6456414902693586
      },
      "updated_probabilities": {
        "correct": 18,
        "brier": 0.34198894823517256
      }
    },
    "strategies": {
      "threshold": {
        "failed_total": 566,
        "extra_granted_core_seconds_total": 384.0,
        "mean_extra_used_core_seconds": 13.078156041666666,
        "times_reallocated": 0,
        "better_than_one_shot": 1,
        "same_as_one_shot": 22,
        "worse_than_one_shot": 1,
        "mean_p99_seconds": 5.041666666666667,
        "mean_recovery_seconds": 4.111111111111111,
        "observed_recoveries": 18
      },
      "one_shot": {
        "failed_total": 548,
        "extra_granted_core_seconds_total": 384.0,
        "mean_extra_used_core_seconds": 14.122871833333333,
        "times_reallocated": 0,
        "better_than_one_shot": 0,
        "same_as_one_shot": 24,
        "worse_than_one_shot": 0,
        "mean_p99_seconds": 5.041666666666667,
        "mean_recovery_seconds": 4.111111111111111,
        "observed_recoveries": 18
      },
      "feedback": {
        "failed_total": 533,
        "extra_granted_core_seconds_total": 384.0,
        "mean_extra_used_core_seconds": 13.5426635,
        "times_reallocated": 16,
        "better_than_one_shot": 4,
        "same_as_one_shot": 20,
        "worse_than_one_shot": 0,
        "mean_p99_seconds": 5.041666666666667,
        "mean_recovery_seconds": 4.111111111111111,
        "observed_recoveries": 18
      },
      "guarded": {
        "failed_total": 546,
        "extra_granted_core_seconds_total": 384.0,
        "mean_extra_used_core_seconds": 14.106205166666667,
        "times_reallocated": 2,
        "better_than_one_shot": 1,
        "same_as_one_shot": 23,
        "worse_than_one_shot": 0,
        "mean_p99_seconds": 5.041666666666667,
        "mean_recovery_seconds": 4.111111111111111,
        "observed_recoveries": 18
      }
    },
    "uniform_brier": 0.75,
    "guard_reasons": {
      "keep_is_best": 8,
      "move": 2,
      "small_expected_gain": 14
    },
    "mean_initial_planning_ms": 1264.7070541631062,
    "mean_feedback_planning_ms": 1233.2150666661619
  },
  "calibration": {
    "started_at": "2026-12-02T20:23:45.2333694+08:00",
    "source_commit": "37dce8ce651fc6163e82d9cc4826edcc26a385c0",
    "host": "Windows with Docker Desktop WSL 2",
    "engine_version": "29.10.1",
    "engine_cpus": 24,
    "image_id": "sha256:fa340133b0be2dc9f01ffc58f03f3bf69f0d81fdd60bdfffd4ff1b11180cc300",
    "groups": {
      "healthy_shared": {
        "inventory_work_ms": 16,
        "service_cpuset": {
          "order": "1",
          "inventory": "0",
          "payment": "0",
          "catalog": "1"
        },
        "measurement": {
          "offered_rps": 24,
          "scheduled_requests": 288,
          "routes": {
            "order": {
              "requests": 96,
              "failed": 0,
              "p99_success_ms": 384.32,
              "statuses": {
                "ok": 96
              }
            },
            "payment": {
              "requests": 96,
              "failed": 0,
              "p99_success_ms": 405.61,
              "statuses": {
                "ok": 96
              }
            },
            "inventory": {
              "requests": 48,
              "failed": 0,
              "p99_success_ms": 274.28,
              "statuses": {
                "ok": 48
              }
            },
            "catalog": {
              "requests": 48,
              "failed": 0,
              "p99_success_ms": 77.94,
              "statuses": {
                "ok": 48
              }
            }
          }
        }
      },
      "overload_shared": {
        "inventory_work_ms": 140,
        "service_cpuset": {
          "order": "1",
          "inventory": "0",
          "payment": "0",
          "catalog": "1"
        },
        "measurement": {
          "offered_rps": 24,
          "scheduled_requests": 288,
          "routes": {
            "order": {
              "requests": 96,
              "failed": 96,
              "p99_success_ms": null,
              "statuses": {
                "504": 96
              }
            },
            "payment": {
              "requests": 96,
              "failed": 0,
              "p99_success_ms": 189.06,
              "statuses": {
                "ok": 96
              }
            },
            "inventory": {
              "requests": 48,
              "failed": 48,
              "p99_success_ms": null,
              "statuses": {
                "503": 10,
                "connection_or_timeout": 38
              }
            },
            "catalog": {
              "requests": 48,
              "failed": 0,
              "p99_success_ms": 61.02,
              "statuses": {
                "ok": 48
              }
            }
          }
        }
      },
      "overload_separate": {
        "inventory_work_ms": 140,
        "service_cpuset": {
          "order": "1",
          "inventory": "0",
          "payment": "3",
          "catalog": "1"
        },
        "measurement": {
          "offered_rps": 24,
          "scheduled_requests": 288,
          "routes": {
            "order": {
              "requests": 96,
              "failed": 95,
              "p99_success_ms": 289.44,
              "statuses": {
                "504": 95,
                "ok": 1
              }
            },
            "payment": {
              "requests": 96,
              "failed": 0,
              "p99_success_ms": 73.88,
              "statuses": {
                "ok": 96
              }
            },
            "inventory": {
              "requests": 48,
              "failed": 47,
              "p99_success_ms": 645.24,
              "statuses": {
                "503": 1,
                "connection_or_timeout": 46,
                "ok": 1
              }
            },
            "catalog": {
              "requests": 48,
              "failed": 0,
              "p99_success_ms": 31.33,
              "statuses": {
                "ok": 48
              }
            }
          }
        }
      }
    }
  },
  "container_policy": {
    "budget": {
      "extra_cpu": 0.35,
      "window_seconds": 8,
      "core_seconds": 2.8
    },
    "pairs": [
      {
        "profile": "payment_heavy",
        "arms": {
          "coupled": {
            "target": "payment",
            "routes": {
              "order": 28,
              "inventory": 12,
              "payment": 45,
              "catalog": 0
            },
            "requests": 192,
            "failed": 85
          },
          "queue": {
            "target": "inventory",
            "routes": {
              "order": 1,
              "inventory": 0,
              "payment": 130,
              "catalog": 0
            },
            "requests": 192,
            "failed": 131
          }
        }
      },
      {
        "profile": "order_heavy",
        "arms": {
          "queue": {
            "target": "inventory",
            "routes": {
              "order": 56,
              "inventory": 7,
              "payment": 8,
              "catalog": 0
            },
            "requests": 162,
            "failed": 71
          },
          "coupled": {
            "target": "inventory",
            "routes": {
              "order": 55,
              "inventory": 4,
              "payment": 22,
              "catalog": 0
            },
            "requests": 162,
            "failed": 81
          }
        }
      },
      {
        "profile": "payment_heavy",
        "arms": {
          "queue": {
            "target": "inventory",
            "routes": {
              "order": 0,
              "inventory": 0,
              "payment": 126,
              "catalog": 0
            },
            "requests": 192,
            "failed": 126
          },
          "coupled": {
            "target": "payment",
            "routes": {
              "order": 29,
              "inventory": 12,
              "payment": 45,
              "catalog": 0
            },
            "requests": 192,
            "failed": 86
          }
        }
      },
      {
        "profile": "mixed",
        "arms": {
          "queue": {
            "target": "inventory",
            "routes": {
              "order": 8,
              "inventory": 0,
              "payment": 107,
              "catalog": 0
            },
            "requests": 216,
            "failed": 115
          },
          "coupled": {
            "target": "payment",
            "routes": {
              "order": 65,
              "inventory": 16,
              "payment": 19,
              "catalog": 0
            },
            "requests": 216,
            "failed": 100
          }
        }
      },
      {
        "profile": "order_heavy",
        "arms": {
          "coupled": {
            "target": "inventory",
            "routes": {
              "order": 66,
              "inventory": 7,
              "payment": 13,
              "catalog": 0
            },
            "requests": 162,
            "failed": 86
          },
          "queue": {
            "target": "inventory",
            "routes": {
              "order": 66,
              "inventory": 9,
              "payment": 13,
              "catalog": 0
            },
            "requests": 162,
            "failed": 88
          }
        }
      },
      {
        "profile": "mixed",
        "arms": {
          "coupled": {
            "target": "payment",
            "routes": {
              "order": 65,
              "inventory": 16,
              "payment": 17,
              "catalog": 0
            },
            "requests": 216,
            "failed": 98
          },
          "queue": {
            "target": "inventory",
            "routes": {
              "order": 3,
              "inventory": 0,
              "payment": 112,
              "catalog": 0
            },
            "requests": 216,
            "failed": 115
          }
        }
      }
    ]
  }
};
