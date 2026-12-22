function extraOnProgramLoad()
{
	document.getElementById('Save').style.display='none';
	document.getElementById('Changepwd').style.display="";
	document.getElementById('old_password').focus();
}

function extraOnFieldFocus(curObj)
{
	
}

function extraOnFieldBlur(curObj)
{
	if(curObj.id=='usm_code' && curObj.value!='')
	{
	}
	if(curObj.id=='old_password' && curObj.value!='')
	{
		 var usm_code = document.getElementById('usm_code').value;
		 var decryptval=document.getElementById("old_password").value;
		 var opqry="select usm_password from users_mst_gen where usm_code='"+usm_code+"'";
		 newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",opqry);
		 var pwd=getResultData;
		 //alert("Encrypted password : "+pwd);
		 var enc=decrypt(pwd);
		 //alert("decrypted password : "+enc);
		 if(decryptval!=enc)
		 {
			flagAndFocusSet('master','old_password','Wrong Password','','',1);
			return false;
		}
		else
		{
			validFieldFlag=0;
			validFlag=0;
			return true;
		}
	}
	if(curObj.id=='dummy_password' && curObj.value!='')
	{
		if(document.getElementById("old_password").value== document.getElementById("dummy_password").value)
		{
			flagAndFocusSet('master','dummy_password','New Password Cannot Be Same as Old Password','','',1);			
			return false;
		}
		 var encryptval=encrypt(document.getElementById("dummy_password").value);
		 document.getElementById("usm_password").value=encryptval;
	}
	if(curObj.id=='reenterpass' && curObj.value!='')
	{
		if((document.getElementById("reenterpass").value)!=(document.getElementById("dummy_password").value))
		{
			flagAndFocusSet('master','reenterpass','Password Does Not Match','','',1);			
			return false;
		}
	}
}

function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{ 
  doOnSave();
}
function Mychange()
{
	 var newpass=document.getElementById("usm_password").value;
	 var user=document.getElementById("usm_code").value;
	 var oldpass=document.getElementById("old_password").value;
	 var updtqry="update users_mst_gen set USM_PASSWORD='"+newpass+"' where usm_code='"+user+"'";
	 //alert(updtqry);
	 if(newpass!='' && oldpass!='')
	 {
		newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",updtqry);
		//alert(getResultData);
		alert("Password Changed Successfully");
		document.getElementById("usm_password").value='';
		document.getElementById("usm_code").value='';
		document.getElementById("old_password").value='';
		document.getElementById("dummy_password").value='';
		document.getElementById("reenterpass").value='';
		document.getElementById("usm_code").value=user;
		document.getElementById("old_password").focus();
	 }
	 else
	 {
		 alert("Password Must Be Entered");
	 }
}