namespace Wave4L.Contact
def profile (h c : Nat) :=
  let q := 3*h-1-2*c
  82*c+(q*q+1)/2
theorem costs :
    profile 14 1 = 843 ∧ profile 12 0 = 613 ∧ profile 10 6 = 637 ∧
    2*65*41+41^2 = 7011 ∧ 2*107*41 = 8774 ∧
    3*843+4*613+637+9+16 = 5643 ∧ 4800+7011-6168 = 5643 ∧
    3*22-1 = 65 ∧ 3*14-1 = 41 ∧ 3*36-1 = 107 ∧
    2*34*14-14^2-(3*14^2+4*12^2+6^2)/2 = 156 ∧ 4*34-2 = 134 ∧
    156*14 = 2*1092 ∧ 1092 = 2*546 ∧ 8*134 ≤ 1092 := by decide +kernel
#print axioms costs
theorem extra (q c : Int) (hq : 0 ≤ q) (hb : q ≤ 41) (hc : 0 ≤ c) :
    164*c+(max 0 (q-2*c))^2 ≥ q^2 := by
  have h := Int.mul_le_mul_of_nonneg_right hb hc
  by_cases e : 0 ≤ q-2*c
  · rw [show max 0 (q-2*c) = q-2*c by omega]
    have a : 164*c+(q-2*c)^2-q^2 = 164*c-4*(q*c)+4*c^2 := by grind
    have := Int.mul_nonneg hc hc
    rw [show c^2 = c*c by grind] at a
    omega
  · rw [show max 0 (q-2*c) = 0 by omega]
    have a := Int.mul_le_mul_of_nonneg_right (by omega : q ≤ 2*c) hq
    have b : 2*c*q = 2*(q*c) := by grind
    rw [show q^2 = q*q by grind]
    omega
#print axioms extra
theorem capacities :
    ((List.range 255).all fun i => 65537 % (i+2) != 0) = true ∧
    257^2 > 65537 ∧ 8774 < 65537 ∧
    10^36 < 2^127 ∧ 2569*2*65537^2 < 2^63 ∧
    2569*2^191*8^36 < 2^320 ∧
    6*72*36*(2569*2^191*8^36)^3 < 2^1024 := by decide +kernel
#print axioms capacities
end Wave4L.Contact
