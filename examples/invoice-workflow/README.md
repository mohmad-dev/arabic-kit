# Invoice workflow demo

`arabic-money-js` line totals + 14% VAT in integer minor units → printed total
(western/eastern digits) → `arabic-amount-words-js` tafqeet → `arabic-slug-js`
filename → parse the printed total back. Synthetic data only.

```bash
npm install   # packages are [publish-first] — see ../README.md
npm test
```
