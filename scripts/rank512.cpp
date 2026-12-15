#include<bits/stdc++.h>
using namespace std;
extern "C" void scipy_cblas_sgemm64_(int,int,int,long,long,long,float,const float*,long,const float*,long,float,float*,long);
const int p=101,D=512;
using V=array<int,3>;
using M=array<int,6>;
V cross(V a,V b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}
int dot(V a,V b){return (inner_product(a.begin(),a.end(),b.begin(),0)%p+p)%p;}
struct Cost{int k,line;V v;};
int main(int argc,char**argv){
 int m,r,n,z;cin>>m>>r>>n>>z;
 int goal=n-(r==0?(m==24?9:1):0);
 if(argc>=2)goal=n-atoi(argv[1]);
 V W[6];for(auto&v:W)for(int&i:v)cin>>i;
 vector<Cost>A(z);for(auto&[k,l,v]:A){cin>>k>>l;for(int&i:v)cin>>i;assert(k<=48);}
 vector<pair<int,int>>edges{{0,0}};vector<int>pos(n),perm(n);iota(perm.begin(),perm.end(),0);
 map<M,int> memo;memo[M{}]=0;
 function<int(M)> id=[&](M a){
  if(memo.count(a))return memo[a];
  int x=max_element(a.begin(),a.end())-a.begin();--a[x];
  int b=id(a);a[x]++;
  edges.emplace_back(b,x);return memo[a]=edges.size()-1;
 };
 for(int i=0;i<n;i++){M a;for(auto&j:a)cin>>j;pos[i]=id(a);}
 vector<array<int,48>> vals(edges.size());vals[0][0]=1;
 vector<float>U((long)n*n),T(n*D);int rank=0,rows=0,total=0;
 int inv[p]={};for(int i=1;i<p;i++)for(int j=1;j<p;j++)if(i*j%p==1)inv[i]=j;
 auto flush=[&](){
  total+=rows;
  for(int l=0;l<rank;l+=D){
   int h=min(rank,l+D);
   for(int i=0;i<rows;i++){
    auto a=T.data()+i*n;
    for(int j=l;j<h;j++){
     int c=(p-int(a[j])%p)%p;a[j]=c;
     if(c)for(int k=j+1;k<h;k++)a[k]+=float(c)*U[j*n+k];
    }
   }
   if(n>h)scipy_cblas_sgemm64_(101,111,111,rows,n-h,h-l,1,T.data()+l,n,U.data()+l*n+h,n,1,T.data()+h,n);
   for(int i=0;i<rows;i++)for(int j=h;j<n;j++)T[i*n+j]=int(T[i*n+j])%p;
  }
  for(int i=0;i<rows&&rank<goal;i++){
   auto a=T.data()+i*n;
   int j=rank;while(j<n&&int(a[j])%p==0)j++;if(j==n)continue;
   if(j!=rank){
    swap(perm[j],perm[rank]);
    for(int k=0;k<rank;k++)swap(U[k*n+j],U[k*n+rank]);
    for(int k=i;k<rows;k++)swap(T[k*n+j],T[k*n+rank]);
   }
   auto u=U.data()+rank*n;int w=inv[int(a[rank])%p];
   for(int k=rank;k<n;k++)u[k]=int(a[k])*w%p;
   for(int j=i+1;j<rows;j++){
    auto q=T.data()+j*n;
    int c=(p-int(q[rank])%p)%p;
    if(c)for(int k=rank+1;k<n;k++)q[k]+=float(c)*u[k];
   }
   rank++;
  }
  rows=0;
 };
 long seed=1111;auto rnd=[&](){return int((seed=seed*16807%2147483647)%p);};
 int stalled=0;
 for(int rep=0;rep<300&&rank<goal&&(rep<50||stalled<4);rep++){
  int old=rank;
  for(auto [k,line,v]:A){
   V a{rnd(),rnd(),rnd()},b{rnd(),rnd(),rnd()},o{},u=cross(v,a);
   array<V,4>X{v,o,a,o},Y{u,cross(v,b),o,cross(a,b)};
   if(line){X={u,cross(v,b),cross(a,b),o};Y={v,a,o,o};}
   int R[6][4];for(int i=0;i<6;i++)for(int j=0;j<4;j++)R[i][j]=dot(W[i],i<3?X[j]:Y[j]);
   for(int l=1;l<(int)edges.size();l++){
    auto [b,i]=edges[l];int *a=R[i],*f=vals[b].data(),*g=vals[l].data();
    for(int j=0;j<min(3,k);j++){int s=0;for(int t=0;t<=j;t++)s+=a[t]*f[j-t];g[j]=s%p;}
    for(int j=3;j<k;j++)g[j]=(a[0]*f[j]+a[1]*f[j-1]+a[2]*f[j-2]+a[3]*f[j-3])%p;
   }
   for(int j=k-1;j>=(rep<45?k/2:0)&&rank<goal;j--){
    for(int i=0;i<n;i++)T[rows*n+i]=vals[pos[perm[i]]][j];
    if(++rows==D)flush();
   }
   if(rank==goal)break;
  }
  if(rows)flush();
  stalled=(rank==old?stalled+1:0);
 }
 cout<<m<<" "<<r<<" "<<n<<" "<<rank<<" "<<n-rank<<" "<<total<<" "<<edges.size()<<" "<<double(clock())/CLOCKS_PER_SEC<<endl;
 return rank==goal?0:1;
}
