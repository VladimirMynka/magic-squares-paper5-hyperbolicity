#include<bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 string file=argv[1];int n,m;ifstream(file+".sz")>>n>>m;
 ifstream in(file+".bin",ios::binary);
 vector<unsigned char> U(n*n),L(n*n),buf(n);vector<int>a(n),R,P;
 int inv[101];for(int i=1;i<=100;i++)for(int j=1;j<=100;j++)if(i*j%101==1)inv[i]=j;
 for(int i=0;i<m&&P.size()<n;i++){
  in.read((char*)buf.data(),n);
  for(int j=0;j<n;j++)a[j]=buf[j];
  for(int k=0;k<int(P.size());k++){
    int j=P[k],v=a[j]%101;
    auto b=U.data()+k*n;L[P.size()*n+k]=v;
    if(v){
     int c=101-v;
     for(int l=j+1;l<n;l++)a[l]+=b[l]*c;
    }
    a[j]=0;
  }
  int j=0;while(j<n&&a[j]%101==0)j++;
  if(j==n)continue;
  auto b=U.data()+P.size()*n;
  int w=inv[a[j]%101];L[P.size()*n+P.size()]=w;
  for(int l=j;l<n;l++)b[l]=a[l]%101*w%101;
  R.push_back(i);P.push_back(j);
 }
 cerr<<n<<" "<<P.size()<<" "<<n-P.size()<<endl;
 ofstream meta(file+".meta");
 for(auto j:R)meta<<j<<" ";meta<<endl;
 for(auto j:P)meta<<j<<" ";meta<<endl;
 ofstream factors(file+".fac",ios::binary);
 factors.write((char*)L.data(),(long)n*P.size());
 factors.write((char*)U.data(),(long)n*P.size());
 ofstream out(file+".sol");
 for(int j=0;j<n;j++)if(find(P.begin(),P.end(),j)==P.end()){
  fill(a.begin(),a.end(),0);a[j]=1;
  for(int i=P.size()-1;i>=0;i--){
   int x=0;for(int z=P[i]+1;z<n;z++)x+=a[z]*U[i*n+z];
   a[P[i]]=(101-x%101)%101;
  }
  for(auto x:a)out<<x<<" ";out<<endl;
 }
}
