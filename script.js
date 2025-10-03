document.addEventListener("DOMContentLoaded", function() {


const userInput = document.querySelector('#user-input');
const searchBtn = document.querySelector('#search-btn');
const easyLabel = document.querySelector('#easy-label');
const mediumLabel = document.querySelector('#medium-label');
const hardLabel = document.querySelector('#hard-label');


const container = document.querySelector('.container');
const userContainer = document.querySelector('.user-container');
const inputCredentials = document.querySelector('.input-credentials');
const statsContainer = document.querySelector('.stats-container');
const progress = document.querySelector('.progress');
const progressItem = document.querySelector('.progress-item');
const easyProgresscircle = document.querySelector('.easy-progress');
const mediumProgressCircle = document.querySelector('.medium-progress');
const hardProgressCircle = document.querySelector('.hard-progress');
const statsCard = document.querySelector('.stats-card');



function validateusername(username) {//function to validate username

    if(username===""){
        alert("Please enter a username");
        return false;
    }
    // LeetCode username regex: 3-16 chars, letters, numbers, _, -, no _ or - at start/end
const leetcodeUsernameRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9_-]{1,14}[a-zA-Z0-9])?$/;
const isValid = leetcodeUsernameRegex.test(username);//test is used to test the username,that is it matching with regrx or not
if (!isValid) {//if not isvalid
    alert("Please enter a valid LeetCode username (3-16 characters, letters, numbers, _, -)");
}
return isValid;//correct username

}

async function fetchuserdetail(username) {//function to fetch user detail from leetcode api and changing text of search button to searching...
     

    try{//it is used for error handling when you think that the code can give error applying of catch(error){} and finally{}is a compulsion while using it
searchBtn.textContent="searching..."
searchBtn.disabled=true;//to disable the button while the data is being fetched

       const proxyUrl = 'https://cors-anywhere.herokuapp.com/'//requested a proxy server from the site and used its url 
       const targetUrl = 'https://leetcode.com/graphql/';
       const myheader= new Headers();
       myheader.append("content-type","application/json")
        const graphql = JSON.stringify({
                query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
                variables: { "username": `${username}` }
            })
            const requestOptions = {
                method: "POST",
                headers: myheader,
                body: graphql,
            };

       const response = await fetch(proxyUrl+targetUrl, requestOptions);
            if(!response.ok) {//if response is not ok
                throw new Error("Unable to fetch the User details");//to throw an error
            }
            const parsedData = await response.json();
            console.log("Logging data: ", parsedData) ;
            displayuserdata(parsedData);

    }
    catch(error){
        statsContainer.innerHTML=`data not found for`;//if error occurs then display this message
    }
    finally{
        searchBtn.disabled=false;//to enable the button after the data is fetched
        searchBtn.textContent= "Search";
    }
}

function updateprogress(solved,total,label,circle){//we have given the arguments while calling so these parameter will take place of the arguments in the function.
const progressdegree= (solved/total)*100;
circle.style.setProperty("--progress-degree",`${progressdegree}%`)//to change the css variable property
label.textContent=`${solved}/${total}`;
if(solved==0){
    label.textContent="no question solved";
}

}

function displayuserdata(parsedData){//a function to see the parsed data which comes in form fo json file 
//by the use of json formatter we can see the data in a proper format.we just have to watch for our fetch query 
//and then its response and copy that response to json formatter
        const totalQues=parsedData.data.allQuestionsCount[0].count;//the total number of questions is retrived when we fetch the data from our parsed data by watching the json file as it is connected now.
        const totalEasyQues = parsedData.data.allQuestionsCount[1].count;
        const totalMediumQues = parsedData.data.allQuestionsCount[2].count;
        const totalHardQues = parsedData.data.allQuestionsCount[3].count;

        const solvedTotalQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
        const solvedTotalEasyQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
        const solvedTotalMediumQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
        const solvedTotalHardQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

        updateprogress(solvedTotalEasyQues,totalEasyQues,easyLabel,easyProgresscircle);
        updateprogress(solvedTotalHardQues,totalHardQues,hardLabel,hardProgressCircle);
        updateprogress(solvedTotalMediumQues,totalMediumQues,mediumLabel,mediumProgressCircle);

        const cardsData = [
            {label: "Overall Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions },
            {label: "Overall Easy Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions },
            {label: "Overall Medium Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions },
            {label: "Overall Hard Submissions", value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions },
        ];
          console.log("card ka data: " , cardsData);

        statsCard.innerHTML = cardsData.map(
            data => 
                    `<div class="card">
                    <h4>${data.label}</h4>
                    <p>${data.value}</p>
                    </div>`
        ).join("")
}

//if the user name is validated then the user detail will be fetched from the api
searchBtn.addEventListener('click',function(){//
const username=userInput.value;//username is the variable that is taking value of userInpur id means the value that is entered in the input field
if(validateusername(username)){

 fetchuserdetail(username);
}

})

});
