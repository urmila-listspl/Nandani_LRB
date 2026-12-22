function extraOnProgramLoad()
{
		document.getElementById('status').innerHTML='';
		document.getElementById('Save').style.visibility='hidden';	
		document.getElementById('Reset').style.visibility='hidden';	
}
function extraOnFieldFocus(curObj)
{
	
	
}

function extraOnFieldBlur(curObj)
{
	
}

function afterExecuteQuery(tablename)
{
	
 
 //setPropertyValue('users_mst_gen','usm_code','enabled','n');
 //setPropertyValue('users_mst_gen','reenterpass','enabled','n');
 
}
function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{ 
	
  doOnSave();
}
var baseurl;
function deletetemp()				
{
    var r=confirm("All Temporary Files Will Be Deleted. Do You Want to Continue ?");
	if (r==true)
	{
		document.getElementById('status').innerHTML=' Please Wait...... ';
  		baseurl=document.URL;
	 	var baseurl2=baseurl.split('/');
	   //var p = baseurl.lastIndexOf("/");
       //baseurl = baseurl.substr(0,p+1);  
       url=baseurl2[0]+"/"+baseurl2[1]+"/"+baseurl2[2]+"/"+baseurl2[3]+"/jsplib/deletetempfiles.jsp";
	  
       getSubjectData(url);
	}
	else
	{
		
	}
   	          
}

function getSubjectData(url)			//for subject data
{
   
    if (window.XMLHttpRequest)
    {   
        req = new XMLHttpRequest();
	req.onreadystatechange = processReqChange1;
	req.open("GET", url, true);
	req.send(null);
    }
    // branch for IE/Windows ActiveX version
    else if (window.ActiveXObject)
    {
	req = new ActiveXObject("Microsoft.XMLHTTP");
	if (req)
	{  
	    req.onreadystatechange = processReqChange1;
	    req.open("GET", url, true);
	    req.send(null);
	}
	
    }
}


function processReqChange1()                      //for subject data
{
 
 			
    if (req.readyState == 4)
    {
		
        // only if "OK"
	    if (req.status == 200)
	     {
			 alert('Files Deleted Successfully');
             document.getElementById('status').innerHTML='Files Deleted Successfully';
         }
       else
	    {
			document.getElementById('status').innerHTML='Error in deletion of files';
            alert("Error in deletion of files ");
	    }
    }
}
