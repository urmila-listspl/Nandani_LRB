
function extraOnProgramLoad()
{
	
}

function extraOnFieldFocus(curObj)
{
	
	if(curObj.id=="usm_emailid" )
	{
		var flg=0;
		var colnm=curObj.id;
		//alert(colnm);
		//var tableName=gridobj.getHeaderCol(gridObj.getColumnCount()-1)
		var propertyValue=getPropertyValue('users_mst_gen',colnm,"not_allowed_char").toLowerCase();
		//alert(propertyValue);
		propertyValue=propertyValue.replace('@','');
		//alert("replace @ ="+propertyValue);
		if(flg==0)//(Number(propertyValue.indexOf('/'))==-1)
		{
		//alert(1111);
			//propertyValue="@"+propertyValue;
			propertyValue="/'$!\~`%^&*:;=?+-<>(){}[]|\"";
			//alert("propertyValue="+propertyValue);
			propertyValue=propertyValue.replace('@','');
			setPropertyValue('users_mst_gen',colnm,"not_allowed_char",propertyValue);
			flg=1;
		}
	}
}

function extraOnFieldBlur(curObj)
{
	if (curObj.id=="usm_brnho")
	{
		if(curObj.value=='B')
		{
			setPropertyValue('users_mst_gen','usm_brncd','required','y');
			document.getElementById('brncd').style.display="";
			document.getElementById('usm_brncd').focus();
		}
		else
		{
			setPropertyValue('users_mst_gen','usm_brncd','required','n');
			document.getElementById('brncd').style.display='none';
		}
	}
	
	/*if (curObj.id=="dummy_password" && curObj.value !='')
	{
	  var encryptval=encrypt(document.getElementById("dummy_password").value);
	  document.getElementById("usm_password").value=encryptval;
	  //alert(encryptval);
	}
	if (curObj.id=="usm_emailid" && curObj.value !='')
	{
		if(!validateEmail(curObj.value))
		{
			validFlag =0;
			validFieldFlag=0;
			curObj.focus();
		}	
	}	*/
}

function afterExecuteQuery(tablename)
{
 /*document.getElementById("dummy_password").value= document.getElementById("usm_password").value;
 document.getElementById("reenterpass").value= document.getElementById("usm_password").value;
 
 if(document.getElementById("usm_status").value=='WORKING')
 {
	document.getElementById("mark_ret_btn").disabled=false;
 }
 else if(document.getElementById("usm_status").value=='RETIRED')
 {
	document.getElementById("mark_work_btn").disabled=false; 
 }
 else
 {
	document.getElementById("mark_ret_btn").disabled=false;
 	document.getElementById("mark_work_btn").disabled=false; 
 }*/
// document.getElementById("usm_code").readOnly=true; 
 //document.getElementById("dummy_password").readOnly=true;
 //document.getElementById("reenterpass").readOnly=true;
 //setPropertyValue('users_mst_gen','usm_code','enabled','n');
 //setPropertyValue('users_mst_gen','reenterpass','enabled','n');

  if(tablename == 'users_mst_gen' && exeQryFlag == 1)
  {
	  var brtype = document.getElementById('usm_brnho').value;
	  if(brtype == 'H')
	  {
		  setPropertyValue('users_mst_gen','usm_brncd','required','n');
		  document.getElementById('brncd').style.display='none';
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
function retir_btnclk()
{
	/*var percd=document.getElementById("usm_code").value;
	var lonacc="select count(*) from ACCPERSONMAP_LRM where  APM_PERCD='"+percd+"'";			
	newExecuteQuery("","","jsplib//exeLoadData.jsp",'n','MAN',"master",lonacc);
	if(getResultData==0)
	{
		var aler=showAlert("11000^","","",2);
		if(aler)
		{					
			document.getElementById('mark_ret_btn').disabled=true;
			document.getElementById('mark_work_btn').disabled=false;
			document.getElementById("usm_status").value='RETIRED';
			setPropertyValue('users_mst_gen','usm_statusdt','required','y');
			setPropertyValue('users_mst_gen','usm_statusdt','enabled','y');
			document.getElementById("usm_statusdt").value='';
			document.getElementById("usm_statusdt").focus();
		}
		else
		{					
			validFlag=1;
			validFieldFlag=1;
			document.getElementById("prm_statu").focus();
			return false;
		}
	}
	else
	{
		alert("Please Assign Customers Mapped To This User To Other User.");
	}*/
}
function work_btnclk()
{
	/*document.getElementById('mark_ret_btn').disabled=false;
	document.getElementById('mark_work_btn').disabled=true;
	document.getElementById("usm_status").value='WORKING';
	document.getElementById("usm_statusdt").value='';
	document.getElementById("usm_statusdt").focus();*/
}
