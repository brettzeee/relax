# RELAX Performance Baseline

## Audit Information

- Date: 2026-12-31
- Website: https://www.naturerelaxation.com/
- Tool: Google Lighthouse 13.0.2
- Reports: 6
- Devices: Mobile and Desktop
- Method: Individual synthetic Lighthouse audits
- Raw reports: private/audits/

## Mobile Results

| Metric | Homepage | Product | Collection |
|---|---:|---:|---:|
| Performance | 45 | 46 | 79 |
| Accessibility | 80 | 86 | 78 |
| Best Practices | 92 | 92 | 92 |
| FCP (s) | 2.1 | 2.3 | 2.0 |
| LCP (s) | 41.2 | 28.3 | 2.0 |
| Speed Index (s) | 12.2 | 8.1 | 7.1 |
| TBT (ms) | 740 | 790 | 470 |
| CLS | 0 | 0.015 | 0.015 |
| Transfer (KiB) | 17328 | 10838 | 3879 |

## Desktop Results

| Metric | Homepage | Product | Collection |
|---|---:|---:|---:|
| Performance | 51 | 51 | 67 |
| Accessibility | 80 | 87 | 81 |
| Best Practices | 92 | 92 | 92 |
| FCP (s) | 0.8 | 0.6 | 0.8 |
| LCP (s) | 3.2 | 4.9 | 2.4 |
| Speed Index (s) | 6.9 | 2.1 | 2.0 |
| TBT (ms) | 10 | 20 | 10 |
| CLS | 0.481 | 0.526 | 0.334 |
| Transfer (KiB) | 17630 | 7632 | 4178 |

## Audited URLs

Homepage:
https://www.naturerelaxation.com/

Product:
https://www.naturerelaxation.com/collections/fixed-static-angle-nature-relaxation-videos/products/4k-crackling-fireplace-static-video-scene-2-or-4-hours?variant=15114082975787

Mobile collection:
https://www.naturerelaxation.com/collections/nature-relaxation-videos

Desktop collection:
https://www.naturerelaxation.com/collections/fixed-static-angle-nature-relaxation-videos

## Observed Performance Problems

- Excessive homepage resource transfers.
- Extremely slow mobile Largest Contentful Paint.
- Elevated mobile Total Blocking Time.
- Poor desktop layout stability.
- Accessibility improvements required.

## Optimization Priorities

1. Optimize LCP-critical resources.
2. Replace unnecessary eager video loading.
3. Reduce JavaScript dependency overhead.
4. Optimize responsive image delivery.
5. Reserve layout space for dynamic content.
6. Reduce third-party resource requests.
7. Improve accessibility and semantic structure.

## Proposed Initial Release Targets

- Lighthouse performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: <= 2.5 seconds
- FCP: <= 1.8 seconds
- TBT: <= 200 milliseconds
- CLS: <= 0.1
- Homepage initial resource budget: 2 MiB
- jQuery dependencies: 0
- Bootstrap dependencies: 0

These are engineering targets, not production guarantees.

## Limitations

Individual synthetic measurements do not represent
real-user performance distributions.

The mobile and desktop collection URLs differ.

SEO scores were not supplied.

Specific causes of slow rendering and layout shifts
require additional profiling.

Final release comparisons should use matching URLs,
consistent test configurations and median results
from repeated audits.

No production modifications were performed.
