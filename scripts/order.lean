namespace OrderBound
theorem angular (j l : Nat) (hl : l ≤ j) (h : 24 ≤ j+2*l) :
    24 ≤ j+l+2*4 := by omega
theorem budgets : 612*4 = 8*306 ∧ 612*8 = 8*612 ∧ 612*10 = 8*765 ∧
    24*2 = 48 ∧ 8*2 = 16 ∧ 10*2 = 20 := by decide +kernel
#print axioms angular
#print axioms budgets
end OrderBound
