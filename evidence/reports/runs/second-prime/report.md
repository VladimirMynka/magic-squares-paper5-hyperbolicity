# Paper 5 second specialization

<!--- RUN_METADATA --->
- `run_id`: `second-prime`
- `ts`: `2026-12-15T11:47:55.916857Z`
<!--- END: RUN_METADATA --->

<!--- CLAIMS --->
<!--- END: CLAIMS --->

<!--- ASSUMPTIONS --->
<!--- END: ASSUMPTIONS --->

<!--- VERIFICATION_STEPS --->
- M2[c=7,p=67108859] MODULAR: specialise the three rows on y=7(x-2)+5 over F_67108859 AFTER differentiation, compress by the three integer 9x3 matrices, form the determinants M0,M1,M2 as bivariate polynomials, then evaluate the formal-(71,71) resultants Res_u(M0,M1), Res_u(M0,M2) at the 33087 nodes 0..33086 and interpolate
<!--- END: VERIFICATION_STEPS --->

<!--- RESULTS --->
- G1 nine tensors, each with dx-exponents k=0..24
- M2 second specialisation c=7: the 12 special abscissae are distinct
- M2[c=7,p=67108859] slope slot 72 cancels in all three determinants, x-degree <= 233 (max 233)
- M2[c=7,p=67108859] degrees: Res1 30164, Res2 30164, affine gcd 24262, homogeneous gcd 27184 (scalar fallbacks 2+2; 122s)
- M2 INDEPENDENT upper bound: at c=7 over F_67108859 Res degrees 30164/30164, affine gcd 24262 = forced multiplicities [2809, 2539, 2539, 2809, 2539, 2539, 2809, 2809, 2565, 295, 5, 5] exactly, homogeneous gcd 27184 <= 27184
<!--- END: RESULTS --->

<!--- CONTRADICTIONS --->
- none
<!--- END: CONTRADICTIONS --->
