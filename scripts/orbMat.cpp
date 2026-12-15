#include<bits/stdc++.h>
using namespace std;
using Z=__int128;
using V=array<int,3>;
using M=array<int,6>;
int dot(V a,V b){return inner_product(a.begin(),a.end(),b.begin(),0);}
Z gcdz(Z a,Z b){return b?gcdz(b,a%b):(a<0?-a:a);}
struct Term{int j;Z c;};
int main(int argc,char**argv){
 string file=argv[1];
 int m,r,n,z;cin>>m>>r>>n>>z;
 V W[6];for(auto&v:W)for(int&i:v)cin>>i;
 vector<pair<int,V>>A(z);for(auto&[k,v]:A){int l;cin>>k>>l;assert(l);for(int&i:v)cin>>i;}
 vector<M>E(n);for(auto&a:E)for(int&j:a)cin>>j;
 vector<vector<Term>>rows;
 const int D=37,B=8*D;
 for(auto [h,v]:A){
  int offs=rows.size();
  rows.resize(offs+h*B);
  V a{-v[1],1,0},b{-v[2],0,1},c{1,0,0},d{0,-1,0},e{0,0,1};
  vector<pair<int,int>>mov[6];
  for(int j=0;j<6;j++){
   auto add=[&](int k,V t){int s=dot(W[j],t);if(s)mov[j].emplace_back(k,s);};
   if(j<3){add(0,a);add(1,b);add(2*B+D,c);}
   else{add(0,v);add(B,e);add(B+1,d);add(2*B+D,d);}
   int norm=0;for(auto [k,t]:mov[j])norm+=abs(t);assert(norm<=10);
  }
  for(int j=0;j<n;j++){
   vector<Z>t(h*B),u(h*B);t[0]=1;
   for(int l=0;l<6;l++)for(int k=0;k<E[j][l];k++){
    fill(u.begin(),u.end(),0);
    for(int i=0;i<h*B;i++)if(t[i])for(auto [s,w]:mov[l])
     if(i+s<h*B)u[i+s]+=w*t[i];
    t.swap(u);
   }
   for(int i=0;i<h*B;i++)if(t[i])rows[offs+i].push_back({j,t[i]});
  }
 }
 stable_sort(rows.begin(),rows.end(),[](auto&x,auto&y){return x.size()<y.size();});
 ofstream out(file+".bin",ios::binary),vec(file+".vec"),sz(file+".sz");
 int cnt=0,nnz=0;Z mx=0;
 for(auto&R:rows)if(!R.empty()){
  Z g=0;for(auto [j,c]:R)g=gcdz(g,c);
  vector<unsigned char>b(n);
  for(auto [j,c]:R){
   c/=g;mx=max(mx,max(c,-c));assert(c>-((Z)1<<62)&&c<((Z)1<<62));
   b[j]=(c%101+101)%101;vec<<j<<" "<<(long)c<<" ";nnz++;
  }
  vec<<"\n";out.write((char*)b.data(),n);cnt++;
 }
 sz<<n<<" "<<cnt<<endl;cerr<<cnt<<" "<<nnz<<" "<<(long)mx<<endl;
}
