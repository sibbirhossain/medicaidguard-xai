window.DEMO_ALERTS = [
 {
  "id": "CLM0015674",
  "date": "2024-11-01",
  "caregiver": "CG00810",
  "patient": "PT000236",
  "p": 1.0,
  "priority": "critical",
  "billed": 5.09,
  "authorized": 3.14,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 0.48
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.21
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 2.332,
    "v": 6.76
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 2.332,
    "v": 4.189
   },
   {
    "f": "hourly_rate_peer_ratio",
    "x": 0.527,
    "v": 1.626
   },
   {
    "f": "billed_to_authorized_ratio",
    "x": 1.619,
    "v": 0.934
   },
   {
    "f": "hourly_rate_peer_robust_z",
    "x": -23.707,
    "v": 0.808
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0021424",
  "date": "2024-11-04",
  "caregiver": "CG00869",
  "patient": "PT001227",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.0,
  "authorized": 3.14,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Clock times align exactly and submission was near-instant, consistent with batch entry rather than observed care.",
    "v": 0.5
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 1.967,
    "v": 6.334
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 60.0,
    "v": 4.004
   },
   {
    "f": "checkout_billing_offset_min",
    "x": 0.0,
    "v": 3.962
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 1.967,
    "v": 2.209
   },
   {
    "f": "start_minute_offset",
    "x": 1.0,
    "v": 0.722
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0031462",
  "date": "2024-11-05",
  "caregiver": "CG00491",
  "patient": "PT000751",
  "p": 1.0,
  "priority": "critical",
  "billed": 14.75,
  "authorized": 3.71,
  "rules": [
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 1.0
   },
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "billed_to_authorized_ratio",
    "x": 3.971,
    "v": 10.102
   },
   {
    "f": "evv_billing_duration_diff",
    "x": 10.791,
    "v": 5.303
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 3.725,
    "v": 3.837
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 10.791,
    "v": 2.644
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 15.749,
    "v": -0.559
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0039791",
  "date": "2024-11-06",
  "caregiver": "CG00851",
  "patient": "PT002023",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.0,
  "authorized": 1.71,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Clock times align exactly and submission was near-instant, consistent with batch entry rather than observed care.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 1.967,
    "v": 5.243
   },
   {
    "f": "checkout_billing_offset_min",
    "x": 0.0,
    "v": 3.728
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 60.0,
    "v": 3.619
   },
   {
    "f": "start_hour",
    "x": 9.0,
    "v": 2.389
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 1.967,
    "v": 2.051
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0014231",
  "date": "2024-11-08",
  "caregiver": "CG00603",
  "patient": "PT000076",
  "p": 1.0,
  "priority": "critical",
  "billed": 4.75,
  "authorized": 4.0,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 8.402
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 2.244
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 1.282
   },
   {
    "f": "caregiver_degree",
    "x": 12.0,
    "v": 0.923
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 10.541,
    "v": -0.869
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0019202",
  "date": "2024-11-11",
  "caregiver": "CG00051",
  "patient": "PT002094",
  "p": 1.0,
  "priority": "critical",
  "billed": 6.0,
  "authorized": 6.29,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 6.201
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 2.038
   },
   {
    "f": "hourly_rate_peer_ratio",
    "x": 1.083,
    "v": 1.639
   },
   {
    "f": "patient_degree",
    "x": 7.0,
    "v": 1.418
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 0.449,
    "v": 1.372
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0028410",
  "date": "2024-11-12",
  "caregiver": "CG00564",
  "patient": "PT000490",
  "p": 1.0,
  "priority": "critical",
  "billed": 4.25,
  "authorized": 4.29,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Clock times align exactly and submission was near-instant, consistent with batch entry rather than observed care.",
    "v": 0.5
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 4.179,
    "v": 6.577
   },
   {
    "f": "checkout_billing_offset_min",
    "x": 0.0,
    "v": 4.366
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 60.0,
    "v": 4.343
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 4.179,
    "v": 3.7
   },
   {
    "f": "start_minute_offset",
    "x": 4.0,
    "v": 0.659
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0036727",
  "date": "2024-11-13",
  "caregiver": "CG00280",
  "patient": "PT000401",
  "p": 1.0,
  "priority": "critical",
  "billed": 4.5,
  "authorized": 5.14,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 7.359
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 1.846
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 0.935
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 0.91
   },
   {
    "f": "caregiver_daily_visits",
    "x": 2.0,
    "v": 0.818
   }
  ],
  "injected": true
 },
 {
  "id": "CLMX000035N",
  "date": "2024-11-15",
  "caregiver": "CG00040",
  "patient": "PT000659",
  "p": 1.0,
  "priority": "critical",
  "billed": 6.41,
  "authorized": 5.43,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "A near-identical claim exists within the same hour.",
    "v": 0.5
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "start_hour",
    "x": 0.4,
    "v": 3.542
   },
   {
    "f": "hour_cos",
    "x": 0.995,
    "v": 3.221
   },
   {
    "f": "near_duplicate_group_size",
    "x": 2.0,
    "v": 1.917
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 1.69
   },
   {
    "f": "caregiver_daily_visits",
    "x": 2.0,
    "v": 0.871
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0008693",
  "date": "2024-11-19",
  "caregiver": "CG00846",
  "patient": "PT001112",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.75,
  "authorized": 3.43,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 7.868
   },
   {
    "f": "caregiver_degree",
    "x": 24.0,
    "v": 2.726
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 2.138
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 1.149
   },
   {
    "f": "authorized_hours",
    "x": 3.429,
    "v": 0.316
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0037805",
  "date": "2024-11-21",
  "caregiver": "CG00803",
  "patient": "PT000523",
  "p": 1.0,
  "priority": "critical",
  "billed": 5.0,
  "authorized": 4.29,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "checkin_checkout_distance_m",
    "x": 0.0,
    "v": 10.245
   },
   {
    "f": "pair_claim_count",
    "x": 1.0,
    "v": 3.751
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 124661.589,
    "v": 1.686
   },
   {
    "f": "provider_caregiver_count",
    "x": 7.0,
    "v": 1.145
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.03,
    "v": 0.845
   }
  ],
  "injected": true
 },
 {
  "id": "CLMX000003D",
  "date": "2024-11-22",
  "caregiver": "CG00544",
  "patient": "PT001945",
  "p": 1.0,
  "priority": "critical",
  "billed": 3.0,
  "authorized": 3.71,
  "rules": [
   {
    "s": "An identical claim exists for the same caregiver, patient and time.",
    "v": 1.0
   },
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "A near-identical claim exists within the same hour.",
    "v": 0.5
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "exact_duplicate_group_size",
    "x": 2.0,
    "v": 11.299
   },
   {
    "f": "near_duplicate_group_size",
    "x": 2.0,
    "v": 1.799
   },
   {
    "f": "caregiver_daily_visits",
    "x": 4.0,
    "v": 1.211
   },
   {
    "f": "caregiver_id_billed_hours_count_30d",
    "x": 14.0,
    "v": -1.046
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 0.827
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0001755",
  "date": "2024-11-26",
  "caregiver": "CG00089",
  "patient": "PT001550",
  "p": 1.0,
  "priority": "critical",
  "billed": 6.0,
  "authorized": 4.86,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 6.661
   },
   {
    "f": "checkout_billing_offset_min",
    "x": -58.433,
    "v": 3.24
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 1.927
   },
   {
    "f": "hourly_rate_peer_ratio",
    "x": 0.878,
    "v": 1.429
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 1.093,
    "v": 1.371
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0019388",
  "date": "2024-11-27",
  "caregiver": "CG00649",
  "patient": "PT001193",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.0,
  "authorized": 3.14,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Clock times align exactly and submission was near-instant, consistent with batch entry rather than observed care.",
    "v": 0.5
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 1.967,
    "v": 6.712
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 60.0,
    "v": 4.514
   },
   {
    "f": "checkout_billing_offset_min",
    "x": 0.0,
    "v": 4.298
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 1.967,
    "v": 2.315
   },
   {
    "f": "start_minute_offset",
    "x": 1.0,
    "v": 0.751
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0029938",
  "date": "2024-11-30",
  "caregiver": "CG00474",
  "patient": "PT000983",
  "p": 1.0,
  "priority": "critical",
  "billed": 7.75,
  "authorized": 6.86,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "day_of_week",
    "x": 5.0,
    "v": 12.069
   },
   {
    "f": "is_weekend",
    "x": 1.0,
    "v": 3.319
   },
   {
    "f": "pair_claim_count",
    "x": 19.0,
    "v": -0.468
   },
   {
    "f": "travel_gap_hours",
    "x": 113.065,
    "v": 0.443
   },
   {
    "f": "billed_amount_peer_ratio",
    "x": 2.128,
    "v": 0.303
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0010318",
  "date": "2024-12-05",
  "caregiver": "CG00475",
  "patient": "PT000662",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.75,
  "authorized": 3.14,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 7.914
   },
   {
    "f": "caregiver_degree",
    "x": 24.0,
    "v": 2.999
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 2.219
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 1.119
   },
   {
    "f": "caregiver_share_of_provider",
    "x": 0.015,
    "v": 0.39
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0013434",
  "date": "2024-12-06",
  "caregiver": "CG00475",
  "patient": "PT002130",
  "p": 1.0,
  "priority": "critical",
  "billed": 3.25,
  "authorized": 2.0,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.21
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 6.257
   },
   {
    "f": "caregiver_degree",
    "x": 24.0,
    "v": 2.185
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 2.167
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 0.876
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 0.7
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0030285",
  "date": "2024-12-09",
  "caregiver": "CG00603",
  "patient": "PT001285",
  "p": 1.0,
  "priority": "critical",
  "billed": 1.75,
  "authorized": 2.29,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 7.334
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 1.947
   },
   {
    "f": "caregiver_degree",
    "x": 12.0,
    "v": 1.113
   },
   {
    "f": "travel_distance_km",
    "x": 195.516,
    "v": 1.048
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 1.03
   }
  ],
  "injected": true
 },
 {
  "id": "CLMX000001O",
  "date": "2024-12-10",
  "caregiver": "CG00279",
  "patient": "PT001626",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.5,
  "authorized": 3.43,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 6.417
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 1.743
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 1.391
   },
   {
    "f": "patient_degree",
    "x": 4.0,
    "v": 1.125
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 0.916
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0039913",
  "date": "2024-12-12",
  "caregiver": "CG00155",
  "patient": "PT000810",
  "p": 1.0,
  "priority": "critical",
  "billed": 4.0,
  "authorized": 4.86,
  "rules": [
   {
    "s": "Implied travel speed from the previous visit is physically impossible.",
    "v": 1.0
   },
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 3.988,
    "v": 6.628
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 327.273,
    "v": 4.134
   },
   {
    "f": "checkout_billing_offset_min",
    "x": -5.783,
    "v": 3.994
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 3.988,
    "v": 3.843
   },
   {
    "f": "travel_gap_hours",
    "x": -5.083,
    "v": -0.993
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0034372",
  "date": "2024-12-14",
  "caregiver": "CG00794",
  "patient": "PT001329",
  "p": 1.0,
  "priority": "critical",
  "billed": 6.0,
  "authorized": 4.86,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "day_of_week",
    "x": 5.0,
    "v": 11.632
   },
   {
    "f": "is_weekend",
    "x": 1.0,
    "v": 3.356
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 125.526,
    "v": 0.512
   },
   {
    "f": "hourly_rate_peer_robust_z",
    "x": 2.0,
    "v": -0.436
   },
   {
    "f": "travel_gap_hours",
    "x": 70.276,
    "v": 0.338
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0043086",
  "date": "2024-12-17",
  "caregiver": "CG00131",
  "patient": "PT001166",
  "p": 1.0,
  "priority": "critical",
  "billed": 3.75,
  "authorized": 4.57,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 3.737,
    "v": 6.538
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 293.478,
    "v": 4.411
   },
   {
    "f": "checkout_billing_offset_min",
    "x": -3.15,
    "v": 4.358
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 3.737,
    "v": 3.679
   },
   {
    "f": "submission_lag_hours",
    "x": 945.75,
    "v": -0.515
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0003637",
  "date": "2024-12-19",
  "caregiver": "CG00067",
  "patient": "PT000247",
  "p": 1.0,
  "priority": "critical",
  "billed": 3.5,
  "authorized": 2.57,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 0.0,
    "v": 7.716
   },
   {
    "f": "caregiver_degree",
    "x": 25.0,
    "v": 2.369
   },
   {
    "f": "caregiver_concentration",
    "x": 0.0,
    "v": 2.127
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.0,
    "v": 0.999
   },
   {
    "f": "caregiver_daily_visits",
    "x": 3.0,
    "v": 0.61
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0018131",
  "date": "2024-12-23",
  "caregiver": "CG00006",
  "patient": "PT001978",
  "p": 1.0,
  "priority": "critical",
  "billed": 1.5,
  "authorized": 0.86,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.29
   }
  ],
  "shap": [
   {
    "f": "checkin_checkout_distance_m",
    "x": 0.0,
    "v": 13.165
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 141507.684,
    "v": 2.298
   },
   {
    "f": "patient_id_billed_hours_hist_mean",
    "x": 0.825,
    "v": -1.003
   },
   {
    "f": "submission_lag_hours",
    "x": 1057.233,
    "v": -0.612
   },
   {
    "f": "billed_to_authorized_ratio",
    "x": 1.75,
    "v": 0.541
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0033443",
  "date": "2024-12-24",
  "caregiver": "CG00092",
  "patient": "PT000490",
  "p": 1.0,
  "priority": "critical",
  "billed": 11.66,
  "authorized": 4.29,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.84
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "billed_to_authorized_ratio",
    "x": 2.721,
    "v": 10.136
   },
   {
    "f": "evv_billing_duration_diff",
    "x": 7.475,
    "v": 5.057
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 2.785,
    "v": 3.663
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 7.475,
    "v": 2.553
   },
   {
    "f": "caregiver_daily_hours",
    "x": 11.663,
    "v": 0.433
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0005402",
  "date": "2024-12-26",
  "caregiver": "CG00517",
  "patient": "PT001665",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.25,
  "authorized": 2.86,
  "rules": [
   {
    "s": "An identical claim exists for the same caregiver, patient and time.",
    "v": 1.0
   },
   {
    "s": "A near-identical claim exists within the same hour.",
    "v": 0.5
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "exact_duplicate_group_size",
    "x": 2.0,
    "v": 12.125
   },
   {
    "f": "near_duplicate_group_size",
    "x": 2.0,
    "v": 3.135
   },
   {
    "f": "caregiver_daily_visits",
    "x": 2.0,
    "v": 0.785
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 0.002,
    "v": -0.615
   },
   {
    "f": "submission_lag_hours",
    "x": 32.367,
    "v": -0.469
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0043934",
  "date": "2024-12-27",
  "caregiver": "CG00627",
  "patient": "PT001958",
  "p": 1.0,
  "priority": "critical",
  "billed": 6.0,
  "authorized": 2.57,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.62
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 3.733,
    "v": 4.564
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 2.647,
    "v": 3.335
   },
   {
    "f": "pair_claim_count",
    "x": 1.0,
    "v": 3.141
   },
   {
    "f": "checkout_billing_offset_min",
    "x": -212.85,
    "v": 3.125
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 3.733,
    "v": 2.611
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0019905",
  "date": "2024-12-30",
  "caregiver": "CG00183",
  "patient": "PT002128",
  "p": 1.0,
  "priority": "critical",
  "billed": 2.0,
  "authorized": 3.43,
  "rules": [
   {
    "s": "Implied travel speed from the previous visit is physically impossible.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "checkin_checkout_distance_m",
    "x": 0.0,
    "v": 13.256
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 57059.829,
    "v": 2.205
   },
   {
    "f": "travel_gap_hours",
    "x": -2.465,
    "v": -0.768
   },
   {
    "f": "billed_to_authorized_ratio",
    "x": 0.583,
    "v": -0.579
   },
   {
    "f": "travel_distance_km",
    "x": 27.706,
    "v": -0.31
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0038244",
  "date": "2024-11-02",
  "caregiver": "CG00880",
  "patient": "PT000384",
  "p": 0.944,
  "priority": "critical",
  "billed": 1.0,
  "authorized": 1.43,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "day_of_week",
    "x": 5.0,
    "v": 10.227
   },
   {
    "f": "is_weekend",
    "x": 1.0,
    "v": 2.762
   },
   {
    "f": "travel_gap_hours",
    "x": 94.131,
    "v": 0.478
   },
   {
    "f": "caregiver_id_billed_hours_hist_mean",
    "x": 2.799,
    "v": -0.348
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.115,
    "v": -0.333
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0015044",
  "date": "2024-12-04",
  "caregiver": "CG00643",
  "patient": "PT001651",
  "p": 0.944,
  "priority": "critical",
  "billed": 10.64,
  "authorized": 6.29,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 0.47
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.25
   }
  ],
  "shap": [
   {
    "f": "evv_billing_duration_diff",
    "x": 4.851,
    "v": 6.651
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 4.851,
    "v": 4.139
   },
   {
    "f": "hourly_rate_peer_ratio",
    "x": 0.543,
    "v": 1.578
   },
   {
    "f": "billed_to_authorized_ratio",
    "x": 1.692,
    "v": 1.01
   },
   {
    "f": "hourly_rate_peer_robust_z",
    "x": -22.746,
    "v": 0.736
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0006521",
  "date": "2024-11-27",
  "caregiver": "CG00793",
  "patient": "PT000885",
  "p": 0.833,
  "priority": "high",
  "billed": 6.75,
  "authorized": 4.86,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 1.0,
    "v": 7.113
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 1.719
   },
   {
    "f": "patient_degree",
    "x": 4.0,
    "v": 0.873
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.053,
    "v": 0.828
   },
   {
    "f": "device_type__missing",
    "x": 1.0,
    "v": 0.531
   }
  ],
  "injected": false
 },
 {
  "id": "CLM0034668",
  "date": "2024-11-20",
  "caregiver": "CG00581",
  "patient": "PT000921",
  "p": 0.663,
  "priority": "high",
  "billed": 0.75,
  "authorized": 2.57,
  "rules": [
   {
    "s": "Verified EVV visit length differs materially from the hours billed.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   },
   {
    "s": "Clock times align exactly and submission was near-instant, consistent with batch entry rather than observed care.",
    "v": 0.5
   }
  ],
  "shap": [
   {
    "f": "checkout_billing_offset_min",
    "x": 0.0,
    "v": 4.57
   },
   {
    "f": "evv_billing_duration_ratio",
    "x": 60.0,
    "v": 4.47
   },
   {
    "f": "evv_billing_duration_abs_diff",
    "x": 0.738,
    "v": 2.233
   },
   {
    "f": "start_minute_offset",
    "x": 4.0,
    "v": 0.921
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.125,
    "v": -0.401
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0036566",
  "date": "2024-12-13",
  "caregiver": "CG00425",
  "patient": "PT000333",
  "p": 0.643,
  "priority": "medium",
  "billed": 4.0,
  "authorized": 4.86,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Clock times align exactly and submission was near-instant, consistent with batch entry rather than observed care.",
    "v": 0.5
   }
  ],
  "shap": [
   {
    "f": "start_hour",
    "x": 9.0,
    "v": 3.334
   },
   {
    "f": "hour_cos",
    "x": -0.707,
    "v": 3.037
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 1.928
   },
   {
    "f": "device_type__missing",
    "x": 1.0,
    "v": 0.808
   },
   {
    "f": "start_minute_offset",
    "x": 0.0,
    "v": 0.731
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0015935",
  "date": "2024-11-01",
  "caregiver": "CG00195",
  "patient": "PT000957",
  "p": 0.37,
  "priority": "low",
  "billed": 1.5,
  "authorized": 1.43,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 1.0,
    "v": 5.693
   },
   {
    "f": "caregiver_concentration",
    "x": 0.003,
    "v": 1.282
   },
   {
    "f": "provider_caregiver_count",
    "x": 7.0,
    "v": 1.171
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.018,
    "v": 0.642
   },
   {
    "f": "caregiver_daily_visits",
    "x": 2.0,
    "v": 0.622
   }
  ],
  "injected": false
 },
 {
  "id": "CLM0012342",
  "date": "2024-11-27",
  "caregiver": "CG00131",
  "patient": "PT001216",
  "p": 0.37,
  "priority": "low",
  "billed": 5.48,
  "authorized": 2.57,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.5
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "billed_to_authorized_ratio",
    "x": 2.131,
    "v": 4.89
   },
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 1.073
   },
   {
    "f": "travel_gap_hours",
    "x": 94.131,
    "v": 0.533
   },
   {
    "f": "pair_claim_count",
    "x": 6.0,
    "v": 0.456
   },
   {
    "f": "device_type__missing",
    "x": 1.0,
    "v": 0.389
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0028959",
  "date": "2024-12-13",
  "caregiver": "CG00407",
  "patient": "PT001186",
  "p": 0.37,
  "priority": "low",
  "billed": 5.75,
  "authorized": 2.4,
  "rules": [
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.66
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "billed_to_authorized_ratio",
    "x": 2.396,
    "v": 6.888
   },
   {
    "f": "caregiver_id_billed_hours_mean_30d",
    "x": 8.375,
    "v": -0.657
   },
   {
    "f": "travel_gap_hours",
    "x": 87.391,
    "v": 0.543
   },
   {
    "f": "submission_lag_hours",
    "x": 289.25,
    "v": 0.479
   },
   {
    "f": "checkin_distance_from_home_m",
    "x": 25.686,
    "v": -0.316
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0017888",
  "date": "2024-12-06",
  "caregiver": "CG00530",
  "patient": "PT001043",
  "p": 0.305,
  "priority": "low",
  "billed": 6.75,
  "authorized": 3.0,
  "rules": [
   {
    "s": "Billed hours exceed the authorised daily hours by a material margin.",
    "v": 0.57
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "billed_to_authorized_ratio",
    "x": 2.25,
    "v": 6.348
   },
   {
    "f": "billed_over_authorized",
    "x": 3.75,
    "v": 0.65
   },
   {
    "f": "travel_gap_hours",
    "x": 21.609,
    "v": 0.427
   },
   {
    "f": "caregiver_degree",
    "x": 10.0,
    "v": 0.343
   },
   {
    "f": "caregiver_daily_hours",
    "x": 6.75,
    "v": 0.34
   }
  ],
  "injected": true
 },
 {
  "id": "CLM0040713",
  "date": "2024-11-15",
  "caregiver": "CG00195",
  "patient": "PT000957",
  "p": 0.304,
  "priority": "low",
  "billed": 1.5,
  "authorized": 1.43,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 1.0,
    "v": 5.777
   },
   {
    "f": "caregiver_concentration",
    "x": 0.003,
    "v": 1.506
   },
   {
    "f": "provider_caregiver_count",
    "x": 7.0,
    "v": 1.367
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.018,
    "v": 1.034
   },
   {
    "f": "authorized_hours",
    "x": 1.429,
    "v": -0.722
   }
  ],
  "injected": false
 },
 {
  "id": "CLM0003818",
  "date": "2024-12-05",
  "caregiver": "CG00574",
  "patient": "PT000455",
  "p": 0.304,
  "priority": "low",
  "billed": 1.25,
  "authorized": 3.14,
  "rules": [
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "pair_claim_count",
    "x": 1.0,
    "v": 5.484
   },
   {
    "f": "caregiver_concentration",
    "x": 0.002,
    "v": 1.866
   },
   {
    "f": "pair_share_of_caregiver",
    "x": 0.016,
    "v": 0.974
   },
   {
    "f": "patient_degree",
    "x": 2.0,
    "v": -0.815
   },
   {
    "f": "checkout_billing_offset_min",
    "x": 54.333,
    "v": 0.789
   }
  ],
  "injected": false
 },
 {
  "id": "CLM0000653",
  "date": "2024-12-25",
  "caregiver": "CG00616",
  "patient": "PT001499",
  "p": 0.241,
  "priority": "low",
  "billed": 3.5,
  "authorized": 4.29,
  "rules": [
   {
    "s": "No EVV verification record is linked to this billed service.",
    "v": 1.0
   },
   {
    "s": "Service billed during overnight hours.",
    "v": 1.0
   }
  ],
  "shap": [
   {
    "f": "evv_present",
    "x": 0.0,
    "v": 1.209
   },
   {
    "f": "travel_gap_hours",
    "x": 94.131,
    "v": 0.921
   },
   {
    "f": "caregiver_daily_visits",
    "x": 2.0,
    "v": 0.88
   },
   {
    "f": "provider_id_billed_hours_hist_std",
    "x": 1.517,
    "v": 0.524
   },
   {
    "f": "provider_caregiver_count",
    "x": 6.0,
    "v": 0.466
   }
  ],
  "injected": false
 }
];
