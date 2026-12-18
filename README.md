# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/lisi359/log-redactor/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/lisi359/log-redactor/reward.svg)

Entry for [Fastest Log Secret Redactor: Mask PII & Keys on make.fun](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).

`main.ts` (Node 22, standard library only) reads `/input/<id>.in` and writes
`/output/<id>.out`. Three regex passes in brief order — API keys, emails,
16-digit cards — over latin1 text so every non-matching byte passes through
untouched. Local check: `node main.ts < sample.txt`.
