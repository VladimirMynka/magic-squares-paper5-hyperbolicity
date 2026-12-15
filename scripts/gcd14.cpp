#define main run
#include "eval14.cpp"
#undef main
P gcdp(P a,P b){
 while(!b.empty()){
  int u=pw(b.back(),p-2);
  while(a.size()>=b.size())a=add(a,b,mod(-ll(a.back())*u),a.size()-b.size());
  swap(a,b);
 }return a;
}
P interp(P f){
 P a,h{1};int fact=1;
 for(int i=0;i<f.size();i++){
  if(i)fact=mod(ll(fact)*i);
  a=add(a,h,mod(ll(f[0])*pw(fact,p-2)));
  for(int j=0;j+1<f.size()-i;j++)f[j]=mod(f[j+1]-f[j]);
  h=add(add({},h,-i),h,1,1);
 }
 return a;
}
int main(int argc,char**argv){
 int d=atoi(argv[1]),s=atoi(argv[2]);P A,B,C;int x,y,z;
 while(cin>>x>>y>>z){A.push_back(x);B.push_back(y);C.push_back(z);}
 auto a=interp(A),b=interp(B),c=interp(C);
 cout<<a.size()-1<<" "<<b.size()-1<<" "<<c.size()-1<<endl;
 auto G=gcdp(gcdp(a,b),c);
 cout<<G.size()-1<<endl;
 if(G.empty())return 0;
 for(int i=0;i<p;i++){
  int n=0;
  while(G.size()>1){
   P H(G.size()-1);int w=G.back();
   for(int j=H.size()-1;j>=0;j--){H[j]=w;w=mod(G[j]+ll(w)*i);}
   if(w)break;
   n++;G=H;
  }
  if(n)cout<<i<<" "<<n<<" y="<<mod(s+d*i)<<"\n";
 }
 cout<<"rest "<<G.size()-1<<endl;
}
