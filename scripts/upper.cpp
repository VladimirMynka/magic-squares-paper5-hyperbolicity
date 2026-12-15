#include<bits/stdc++.h>
using namespace std;
using P=vector<int>;
using ll=long long;
constexpr int p=67108763,D=33086;
int power(ll b,int n){ll z=1;while(n){if(n&1)z=z*b%p;b=b*b%p;n/=2;}return z;}
void trim(P&a){while(a.size()&&!a.back())a.pop_back();}
void remp(P&a,const P&b){
 ll v=power(b.back(),p-2);
 for(int i=int(a.size())-int(b.size());i>=0;i--){
 ll c=(p-a[i+b.size()-1])*v%p;
 for(int j=0;j<b.size();j++)a[i+j]=(a[i+j]+c*b[j])%p;}
 trim(a);
}
int result(P a,P b){
 trim(a);trim(b);if(a.empty()||b.empty())return 0;
 int n=a.size()-1,m=b.size()-1;
 if(n<71&&m<71)return 0;
 ll z=1;
 if(n<71){z=power(b.back(),71-n);if((71-n)%2)z=p-z;}
 if(m<71)z=power(a.back(),71-m);
 while(b.size()>1){
 n=a.size()-1;m=b.size()-1;
 remp(a,b);if(a.empty())return 0;
 if((n*m)%2)z=p-z;
 z=z*power(b.back(),n+1-a.size())%p;
 a.swap(b);}
 return z*power(b.back(),a.size()-1)%p;
}
int A[9][3][25][79];
P det(int r,int x){
 ll h[3][3][26]={},t[73]={};
 for(int i=0;i<3;i++)for(int j=0;j<25;j++){
 ll a[3]={};for(int k=78;k>=0;k--)for(int u=0;u<3;u++)a[u]=(a[u]*x+A[r+i][u][j][k])%p;
 h[0][i][j]=a[0];h[1][i][j]+=a[1];h[1][i][j+1]+=a[2];
 if(j)h[2][i][j-1]=j*a[0]%p;
 }
 for(int i=0;i<3;i++){
 ll w[49]={};int j=(i+1)%3,k=(i+2)%3;
 for(int a=0;a<26;a++)for(int b=0;b<24;b++)
 w[a+b]+=h[1][j][a]*h[2][k][b]-h[1][k][a]*h[2][j][b];
 for(int a=0;a<49;a++)for(int b=0;b<25;b++)t[a+b]+=w[a]%p*h[0][i][b];}
 assert(t[72]%p==0);P out(72);for(int j=0;j<72;j++)out[j]=(t[j]%p+p)%p;
 return out;
}
P interp(P a){
 for(int i=1;i<=D;i++){ll v=power(i,p-2);
 for(int j=D;j>=i;j--)a[j]=(a[j]+p-a[j-1])*v%p;}
 for(int i=D-1;i>=0;i--)for(int j=i;j<D;j++)a[j]=(a[j]+ll(p-i)*a[j+1])%p;
 trim(a);return a;
}
int main(){
 for(auto&r:A)for(auto&s:r)for(auto&t:s)for(auto&u:t)assert(cin>>u);
 P a(D+1),b(D+1);
 for(int i=0;i<=D;i++){
 P u=det(0,i);a[i]=result(u,det(3,i));b[i]=result(u,det(6,i));}
 a=interp(a);b=interp(b);cout<<a.size()-1<<" "<<b.size()-1<<endl;
 { ofstream u("resultA"),v("resultB"); for(int x:a)u<<x<<" ";for(int x:b)v<<x<<" "; }
 while(!b.empty()){remp(a,b);swap(a,b);}
 cout<<a.size()-1<<endl;
}

