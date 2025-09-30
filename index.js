let proname = document.getElementById("proname")

async function fetchUser(username){
    let response = await fetch(`http://api.github.com/users/${username}`)
    let result = await response.json()

    const {avatar_url,name,bio,followers,following,public_repos,html_url  } = result
    if(!avatar_url){
        document.getElementById("userdetails").innerHTML=`<h1>User Not Found</h1>`
        return
    }
   
    document.getElementById("userdetails").innerHTML=`
                <div class="userinfo">
                            <img src=${avatar_url} id = "image" alt="">
                                <div>
                                    <p>${name}</p>
                                    <p>${bio}</p>
                                </div>
                        </div>
                        <div class="userfollow">
                            <div class="userfollowdetails">
                                <div>
                                    <p>Follower</p>
                                    <p>${followers}</p>
                                </div>
                                <div>
                                    <p>Following</p>
                                    <p>${following}</p>
                                </div>
                                <div>
                                    <p>Repo</p>
                                    <p>${public_repos}</p>
                                </div>
                            </div >
                            <a href=${html_url} target = '_blank' class = "visitbtn">
                            <div class = "visitbtn">
                                 Visit Profile
                            </div>
                            </a>
                            
                        </div>
                    </div>
    `
}


document.getElementById("btn").addEventListener("click",()=>{
    let profilename = proname.value
    fetchUser(profilename)

})