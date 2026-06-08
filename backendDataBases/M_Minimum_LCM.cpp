#include<bits/stdc++.h>
using namespace std;


int main(){
    int t;
    cin>>t;

    while(t--){
        int n;
        cin>>n;

        int ans=0,a1=1,b1=n-1,hcf;

        for(int i=1;2*i<=n;i++){
            int a=i,b=n-i;
            if(b%a==0 ) hcf=a;
            if(hcf>ans){
                ans=hcf;
                a1=a;
                b1=b;
            }
        }

        cout<<a1<<" "<<b1<<"\n";
    }
}