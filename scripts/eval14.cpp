#include<bits/stdc++.h>
using namespace std;
using ll=long long;
constexpr int p=65537;
using P=vector<int>;
int mod(ll x){return (x%p+p)%p;}
int pw(int x,int n){int a=1;for(;n;n/=2,x=mod(ll(x)*x))if(n%2)a=mod(ll(x)*a);return a;}
void trim(P&a){while(a.size()&&!a.back())a.pop_back();}
P add(P a,const P&b,int c=1,int j=0){
 a.resize(max(a.size(),b.size()+j));for(int i=0;i<b.size();i++)a[i+j]=mod(a[i+j]+ll(c)*b[i]);trim(a);return a;}
P mul(const P&a,const P&b){if(!a.size()||!b.size())return {};
 P c(a.size()+b.size()-1);
 for(int i=0;i<c.size();i++){
  ll s=0;for(int j=max(0,i+1-int(b.size()));j<=min(i,int(a.size())-1);j++)s+=ll(a[j])*b[i-j];c[i]=mod(s);}
 trim(c);return c;}
int res(P a,P b){
 int r=1;
 for(int k=0;k<2;k++){
   P&x=k?b:a;P&y=k?a:b;
   if(x.empty()||x.size()<42&&y.size()<42)return 0;
   if(x.size()<42)r=mod(ll(r)*pw(k?y.back():mod(-y.back()),42-x.size()));
 }
 while(b.size()>1){
  int i=a.size()-1,j=b.size()-1,u=pw(b.back(),p-2);
  if(i*j%2)r=mod(-r);
  while(a.size()>=b.size())a=add(a,b,mod(-ll(a.back())*u),a.size()-b.size());
  if(a.empty())return 0;
  r=mod(ll(r)*pw(b.back(),i+1-a.size()));
  swap(a,b);
 }
 return mod(ll(r)*pw(b[0],a.size()-1));
}
P det(vector<array<P,3>>&A,int i,int j,int k){
 P r;
 for(int l=0;l<3;l++){int a=(l+1)%3,b=(l+2)%3;
 r=add(r,mul(A[i][l],add(mul(A[j][a],A[k][b]),mul(A[j][b],A[k][a]),-1)));}
 assert(r.size()<=42);return r;}
int V[8][2569];
struct Row{int a,b,c,i,j,k;};
Row E[2569];
int main(int argc,char**argv){
 int d=atoi(argv[1]),s=atoi(argv[2]),n=atoi(argv[3]);
 for(auto&[a,b,c,i,j,k]:E)cin>>a>>b>>c>>i>>j>>k;
 for(auto&v:V)for(int&x:v)cin>>x;
 assert(cin);
 for(int x=0;x<=n;x++){
  int y=mod(s+ll(x)*d);
  int a=mod(1-x-y),b=mod(1-x+y);
  int X[2][23];
  for(int j=0;j<=22;j++){X[0][j]=pw(a,j);X[1][j]=pw(b,j);}
  ll C[8][15][15][3]={};
  for(int l=0;l<2569;l++){
   auto [u,v,w,i,j,k]=E[l];ll t=mod(ll(X[0][u])*X[1][v]);
   ll du=u?mod(ll(u)*X[0][u-1]*X[1][v]):0,dv=v?mod(ll(v)*X[0][u]*X[1][v-1]):0;
   for(int h=0;h<8;h++){
    auto q=C[h][i][j];ll f=V[h][l];
    q[0]+=f*t;q[1]-=f*(du+dv);q[2]+=f*(dv-du);
   }
  }
  vector<array<P,3>>A(8);
  P Y[3][15];for(int i=0;i<3;i++)Y[i][0]={1};
  for(int k=1;k<=14;k++){
   Y[0][k]=mul(Y[0][k-1],{1,p-1});Y[1][k]=mul(Y[1][k-1],{p-1,p-1});
   Y[2][k]=mul(Y[2][k-1],{mod(2*y),mod(2-2*x)});
  }
  for(int i=0;i<=14;i++)for(int j=0;i+j<=14;j++){
   P M=mul(mul(Y[0][i],Y[1][j]),Y[2][14-i-j]);
   for(int h=0;h<8;h++){
    auto q=C[h][i][j];auto&t=A[h];
    t[0]=add(t[0],M,mod(q[0]));
    t[1]=add(add(t[1],M,mod(q[1])),M,mod(q[2]),1);
   }
  }
  for(auto&t:A){for(int i=1;i<t[0].size();i++)t[2].push_back(mod(i*t[0][i]));trim(t[2]);}
  P U=det(A,0,1,2),W=det(A,3,4,5),Z=det(A,6,7,0);
  cout<<res(U,W)<<" "<<res(U,Z)<<" "<<res(W,Z)<<"\n";
 }
 return 0;
}
