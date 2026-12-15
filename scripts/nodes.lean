namespace Wave4L.Nodes
set_option maxHeartbeats 0
def bounds (a d c n m t : Int) :=
  let K := a^2*d
  (m+1)*((K+c)/12-(m%2)*n/4+m*((m-1)*K-(m+2)*(c-3*n/2))/6+d*(t^2+(1-m)*a*t)/2)
def loss (m : Nat) : Nat :=
  ((List.range (m/2)).map (fun i =>
    let r := i+1
    (m-2*r+1)*(m+1) - (m+1-3*r)*(m-r+1))).sum
theorem orb8 : bounds 2 32 256 96 1200 100 = 111491232 ∧
  2*1200 > 2*(2+100) ∧ 1200 = 12*100 ∧ 12 = 2*6 ∧
  bounds 2 32 256 96 22 0 = 736 ∧
  bounds 2 32 256 96 24 0 = 4000 ∧ bounds 2 32 256 96 34 1 = 2800 ∧
  128-(256-3*96/2:Int) = 16 ∧ 128-(256-3*80/2:Int) = -8 ∧
  128-(256-3*64/2:Int) = -32 := by decide +kernel
theorem orb9 : bounds 3 64 768 256 47 0 - 256*(loss 47:Int) = 8448 ∧
  bounds 3 64 768 256 63 1 - 256*(loss 63:Int) = 20736 ∧
  bounds 3 64 768 256 840 50 - 256*(loss 840:Int) = 1926192 ∧
  576-(768-3*256/2:Int) = 192 := by decide +kernel
theorem sumLoss (q : Int) :
  6*((6*q+1)*9*q^2-2*q*(6*q+1)^2) + 12*(6*q+1)*(2*q)*(2*q+1) -
  3*(2*q)*(2*q+1)*(4*q+1) = 6*(22*q^3+11*q^2+q) := by grind
theorem grow (i : Int) :
  let m := 48*i
  let t := 3*(i-1)
  (m+1)*(112+32*m*(m-7)+32*(t^2+(1-m)*3*t)) -
    256*(22*(8*i)^3+11*(8*i)^2+8*i) =
  5632*i^3+13600*i^2+6112*i+112 := by grind
#print axioms orb8
#print axioms orb9
#print axioms sumLoss
#print axioms grow
end Wave4L.Nodes
namespace Wave4L.Nodes
theorem partialBound :
    bounds 2 32 256 96 6000 1 - 26*(22*1000^3+11*1000^2+1000) =
      545910080 ∧
    2*6000 > 2*(2+1) ∧ 6000 = 6*1000 ∧ 6000 = 2*3000 ∧
    26*22 < 576 ∧ 576 < 27*22 ∧ 16 ≤ 26 := by decide +kernel
#print axioms partialBound
end Wave4L.Nodes
namespace Wave4L.Nodes
theorem contactWeight (e r j : Int) :
    2*e*(r-1)-e*(r*j-2) = e*r*(2-j) := by grind
#print axioms contactWeight
end Wave4L.Nodes
namespace Wave4L.Nodes
def capped :=
  ((List.range 360).map fun i =>
    let r := i+1
    (721-2*r)*4801 - (721-3*r)*(4801-r)).sum
theorem cap :
    bounds 2 32 256 96 4800 384 = 21833104416 ∧
    capped = 214920120 ∧
    21833104416-96*capped = 1200772896 ∧
    4800*2 > 2*(2+384) ∧ 4800-2*2040 = 720 ∧
    4800 = 24*200 ∧ 384 = 24*16 ∧ 2040 = 24*85 ∧
    2040 ≤ 4800/2 ∧ 85 < 6*16 := by decide +kernel
#print axioms cap
end Wave4L.Nodes
