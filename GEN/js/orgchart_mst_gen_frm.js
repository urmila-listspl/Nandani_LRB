// JavaScript Document
	var sorm = "";			//Single or multiple
	var cntcomp = 0;		//count companies under plant
	var p_app = "";			//Plant applicable
	var afi_con="";			//AFI Module connected or not
	var orgflg = 0;
	var cntpar = 0;
	var comExist="";
	var com=0;
	var FormXml = "";
	var BeanArray = "";						// complete table, fields, properties
	var GridBean = "";						// grid ids & grid lables					
	var LabelBean = ""						// form lable of the lablesfields
	var FormObj = "";
	var XmlFile = "" ;
	var Flag = 0;
	var curobj="";
	var validFlag=0;
	var exeQryFlag=0;
	var valstr="";
	var fl=0;
	var fieldobj="";
	var shrFlg=0;
	var xmlFileArray =new Array();
	var tfl=0;
	treeValueStr="";
	treeQuery="orgchart";
	var getResultData="";
	var keyval="";	
	var comflg=0;	
	var save_flg=0;
	
function orgchart_mst_gen_frm()
{
	FormXml = "";
	BeanArray = "";						// complete table, fields, properties
	GridBean = "";						// grid ids & grid lables					
	LabelBean = "";						// form lable of the lablesfields
	FormObj = "";
	XmlFile = "";
	keyval="";
	Flag = 0;
	fl=0;
	tfl=0;
	curobj="";
	validFlag=0;
	exeQryFlag=0;
	valstr="";
	fieldobj="";
	treeValueStr="";
	treeQuery="orgchart";
	getResultData="";
	comflg=0;
	var valid= false;
	FormObj = document.getElementById('orgchart_mst_gen_frm');						// to set the form object to call set val
	XmlFile = "../../config/GEN/orgchart_mst_gen_frm.xml";
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");
	//GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
	document.getElementById("ocsm_isitabin").disabled=true;
	fieldobj=document.getElementById("ocsm_type");
	fieldobj.focus();
	doOnLoad();
}
function doOnLoad()
{
	baseurl=document.URL;
	//alert(baseurl);
	var p = baseurl.lastIndexOf("/");
	baseurl = baseurl.substr(0,p+1);  
	frm=document.forms;
	fname=frm[0].id;
	setFormTitle("Organization Chart");
	//gridButtonVisible(false);
 	//document.getElementById("Show_Tree").style.display = '';
	//document.getElementById("Show_Tree").disabled=false;
	create_hidden_fields(XmlFile);
	document.getElementById("entrystatus").value='A';
	copyFromValueHeader(BeanArray[0]);
	//document.getElementById("Accountininfo").disabled=true;
	
	if(document.getElementById("suborgappro_appl").value=='N')
	{
		document.getElementById("ocsm_type").remove(6);
	}
	
	//----------25/8/10
	executeQuery("",BeanArray[0],"s_or_m","jsplib//loadData.jsp","n","GEN");
	orgflg++;
	executeQuery("",BeanArray[0],"cnt_comp","jsplib//loadData.jsp","n","GEN");
	orgflg++;
	executeQuery("",BeanArray[0],"plnt_apl","jsplib//loadData.jsp","n","GEN");//---25/8/10
	orgflg++;
	executeQuery("",BeanArray[0],"afi_con","jsplib//loadData.jsp","n","GEN");//---30/8/10
	orgflg++;
	if(afi_con=="N")
	{
		document.getElementById("ocsm_accappl").value="N";
		document.getElementById("ocsm_accappl").disabled=true;
		document.getElementById("Accountininfo").disabled=true;
	}
	else
	{
		document.getElementById("ocsm_accappl").value="Y";
		document.getElementById("ocsm_accappl").disabled=false;
		document.getElementById("Accountininfo").disabled=false;
	}
}

function callValidate(Ctrl)
{
	fieldobj=Ctrl;
	validFlag=0;
	fl=0;
	trimCtrlvalue=trim(Ctrl.value);
	var valid=validate(Ctrl.id,trimCtrlvalue);
	window.status=Ctrl.id+"--"+valid;

	if(Ctrl.id=="ocsm_website" && trimCtrlvalue!="")
	{
		if(!valid)
		{
			validFieldFlag=1;
			validFlag=1;
			document.getElementById("ocsm_website").focus();
		}
		else
		valid=validateUrl(trimCtrlvalue);
	}
	else if(Ctrl.id=="ocsm_email" && trimCtrlvalue!="")
	{
		if(!valid)
		{
			validFieldFlag=1;
			validFlag=1;
			document.getElementById("ocsm_email").focus();
		}
		else
		valid=validateEmail(trimCtrlvalue);
	}
	if(Ctrl.id=="ocsm_website" && trimCtrlvalue!="" && !valid)
	{
		validFieldFlag=1;
			validFlag=1;
			document.getElementById("ocsm_website").focus();
	}
	treeValueStr=document.getElementById("ocsm_chartid").value;
	//alert('b4 validation');
	if(!valid)
	{
		validFlag=1;
		validFieldFlag=1;
	}
	else
	{
/*		if(fieldobj.id=='ocsm_chartid' && validFlag==1)// && fldobj.id !=curobj.id)
		{
			validFieldFlag=1;
			//validFlag=0;
			document.getElementById("ocsm_chartid").focus();
		}
		if(fieldobj.id=='ocsm_shortname' && validFlag==1)// && fldobj.id !=curobj.id)
		{
			validFieldFlag=1;
			//validFlag=0;
			document.getElementById("ocsm_shortname").focus();
		}
		if(fieldobj.id=='ocsm_parentid' && validFlag==1 ) // && fldobj.id !=curobj.id)
		{
			validFieldFlag=1;
			//validFlag=0;
			document.getElementById("ocsm_parentid").focus();
		}*/
		if(((Ctrl.id).toUpperCase())=="OCSM_TYPE")
		{

			//-----------8-9-10 Change required property of addr & city 
			if(Ctrl.value=="L" || Ctrl.value=="C" ||Ctrl.value=="P")
			{
				BeanArray[''+0+'*'+10+'*'+10]='y';
				BeanArray[''+0+'*'+11+'*'+10]='y';
				document.getElementById(lbl_bean[10]).innerHTML=lbl_bean[10+"*"+10]+"*";
				document.getElementById(lbl_bean[11]).innerHTML=lbl_bean[11+"*"+11]+"*"+"[F9]";
			}
			else
			{
				BeanArray[''+0+'*'+10+'*'+10]='n';
				BeanArray[''+0+'*'+11+'*'+10]='n';
				document.getElementById(lbl_bean[10]).innerHTML=lbl_bean[10+"*"+10];
				document.getElementById(lbl_bean[11]).innerHTML=lbl_bean[11+"*"+11]+"[F9]";
			}
			//-------
			
			//document.getElementById("ocsm_type").disabled=true;
			 if(Ctrl.value=="M" || Ctrl.value=="T")
			{
				//document.getElementById("ocsm_accappl").value="N";
				//document.getElementById("ocsm_accappl").disabled=true;
				document.getElementById("ocsm_demplanallowed").value="N";
				document.getElementById("ocsm_demplanallowed").disabled=true;
				document.getElementById("ocsm_address").disabled=true;
				document.getElementById("ocsm_city").disabled=true;
				document.getElementById("ocsm_citydesc").disabled=true;
				document.getElementById("ocsm_phones").disabled=true;
				document.getElementById("ocsm_fax").disabled=true;
				document.getElementById("ocsm_email").disabled=true;
				document.getElementById("ocsm_website").disabled=true;
				if(Ctrl.value=="T")
				{
					document.getElementById("ocsm_isitabin").value="N";
					document.getElementById("ocsm_isitabin").disabled=true;
					document.getElementById("ocsm_realorvirtual").value="R";
					document.getElementById("ocsm_realorvirtual").disabled=true;
					document.getElementById("ocsm_parentid").disabled=true;
				}
				else if(Ctrl.value=="M")
				document.getElementById("ocsm_isitabin").disabled=false;
			}
			else if(Ctrl.value=="S" )
			{
				//document.getElementById("ocsm_accappl").value="N";
				//document.getElementById("ocsm_accappl").disabled=true;
				document.getElementById("ocsm_isitabin").disabled=false;
			}
			/*else if(Ctrl.value=="L" || Ctrl.value=="C")
			{
				document.getElementById("ocsm_accappl").value="Y";
				document.getElementById("ocsm_accappl").disabled=true;
			}*/
		}
		else if(((Ctrl.id).toUpperCase())=="OCSM_CHARTID" && trimCtrlvalue!="") // &&  exeQryFlag==0
		{
			comflg=1;
			executeQuery(trimCtrlvalue,BeanArray[0],"ocsm_title","jsplib//loadData.jsp","n","GEN");	
			comflg=0;
			if(getResultData!="")
			{
				validFlag=1;
				validFieldFlag=1;
				showAlert("This Id Was Alraedy Used As A Company Code","","",1);
				Ctrl.focus();
			}
			if(document.getElementById("ocsm_type").value=="L")
			{
			tfl=1;
			executeQuery("",BeanArray[0],"ocsm_shortname","jsplib//loadData.jsp","n","GEN");	
			tfl=0;
			}
			
			//---------25/8/10			
			if(document.getElementById("ocsm_type").value=="C" && sorm=="S" && cntcomp>=1)
			{
					if(com==0)
					{
					executeQuery((document.getElementById("ocsm_type").value+"~"+document.getElementById("ocsm_chartid").value),BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");
					exeQryFlag=0;
					}									
					if(comExist=="")
					{	
						com=0;
						showAlert("3010^","","",1);
						document.getElementById("ocsm_chartid").focus();
					}
					else
						com=1;	
			}			
			//---------
			
			var valueStr=document.getElementById("ocsm_type").value+"~"+trimCtrlvalue;
			shrFlg=1;
			executeQuery(valueStr,BeanArray[0],"ocsm_chartid","jsplib//loadData.jsp","n","GEN");
			shrFlg=0;
			if( fl!=1 && (valStr=="" || valStr==null || valStr=="null")&&  exeQryFlag==0)  //|| valStr.toUpperCase().indexOf("EXCEPTION")!=-1 
			{
				executeQuery(valueStr,BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");    //executeQuery(valstr,tbnm1,fldName,jspName)
				valueStr=document.getElementById("ocsm_parentid").value;
				if (valueStr=="null" || valueStr=="")
				{
					document.getElementById("ocsm_parentid").value="";
				}
				else
				{				
					if(document.getElementById("ocsm_type").value == "C")
					valStr="L";
					else if(document.getElementById("ocsm_type").value == "P")
					valStr="C";
					else if(document.getElementById("ocsm_type").value == "S")
					valStr="P";
					else if(document.getElementById("ocsm_type").value == "M")
					valStr="S"+"','"+"M";
					valueStr=valStr+"~"+document.getElementById("ocsm_parentid").value+"~"+document.getElementById("ocsm_chartid").value;
					executeQuery(valueStr,BeanArray[0],"ocsm_parentid","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				}
				valueStr=document.getElementById("ocsm_city").value;
				if (valueStr=="null")
				{
					document.getElementById("ocsm_city").value="";
				}
				else
				{		
					executeQuery(valueStr,BeanArray[0],"ocsm_city","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				}
			}
		}
		else if(((Ctrl.id).toUpperCase())=="OCSM_PARENTID" && trimCtrlvalue!="")
		{
			
			var valueStr=trimCtrlvalue;
			if (document.getElementById("ocsm_chartid").value == trimCtrlvalue)
			{
				validFlag=1;
				validFieldFlag=1;
				document.getElementById("ocsm_parenttitle").value = "";
				showAlert("3007^","","",1);
				document.getElementById("ocsm_parentid").focus();
	//			Ctrl.select();
			}
			else
			{		if(document.getElementById("ocsm_type").value == "C")
					valStr="L";
					else if(document.getElementById("ocsm_type").value == "P")
					valStr="C";
					else if(document.getElementById("ocsm_type").value == "S")
					valStr="P";
					else if(document.getElementById("ocsm_type").value == "M")
					valStr="S"+"','"+"M";
					else if(document.getElementById("ocsm_type").value == "A")
					valStr="L','C','P";
					valueStr=valStr+"~"+document.getElementById("ocsm_parentid").value+"~"+document.getElementById("ocsm_chartid").value;
				//executeQuery(valueStr,BeanArray[0],"ocsm_parentid","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				
				
				//-------------------25/8/10				
				if((document.getElementById("ocsm_type").value == "P") && p_app=="N")
				{
				executeQuery((document.getElementById("ocsm_parentid").value),BeanArray[0],"cnt_prnt","jsplib//loadData.jsp","n","GEN");				
					if(cntpar>=1)
					{
						if(com==0)
						{
					executeQuery((document.getElementById("ocsm_type").value+"~"+document.getElementById("ocsm_chartid").value),BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");
						//exeQryFlag=0;							
						}									
						if(comExist=="")
						{	
							com=0;		
							showAlert("3011^","","",1);
							document.getElementById("ocsm_parentid").focus();
						}
						else 
							com=1;
					}
				}
				else
				executeQuery(valueStr,BeanArray[0],"ocsm_parentid","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)

			}
		}
		else if(((Ctrl.id).toUpperCase()) == "OCSM_PARENTID"  && (document.getElementById("ocsm_parentid").value == "" || document.getElementById("ocsm_parentid").value == "null"))
		{			
			if(document.getElementById("ocsm_type").value!="L" && document.getElementById("ocsm_type").value!="T" && keyval!="F9")
			{
				validFlag=1;
				validFieldFlag=1;
				showAlert("3008^","","",1);
				document.getElementById("ocsm_parentid").focus();
			}
			else
			   document.getElementById("ocsm_parenttitle").value = "";
		}
		else if(((Ctrl.id).toUpperCase())=="OCSM_CITY" && trimCtrlvalue!="")
		{
			var valueStr=trimCtrlvalue;
			executeQuery(valueStr,BeanArray[0],"ocsm_city","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
		}
		else if(((Ctrl.id).toLowerCase())=="ocsm_phones" && trimCtrlvalue!="")
		{
			if(trimCtrlvalue.length<6)
			{
				validFlag=1;
				validFieldFlag=1;
				showAlert("517^","","",1);
				document.getElementById("ocsm_phones").focus();
			}
		}
		else if(((Ctrl.id).toLowerCase())=="ocsm_fax" && trimCtrlvalue!="")
		{
			if(trimCtrlvalue.length<5)
			{
				validFlag=1;
				validFieldFlag=1;
				showAlert("517^","","",1);
				document.getElementById("ocsm_fax").focus();
			}
		}
		else if(((Ctrl.id).toLowerCase())=="ocsm_accappl")
		{
			if(Ctrl.value=='Y')
			{
				if(document.getElementById("ocsm_entrystatus").value=='A')
				{
					document.getElementById("Accountininfo").disabled=false;
					document.getElementById("Accountininfo").focus();
				}
				if(exeQryFlag==0)
				{
					var parentorgid = trim(document.getElementById("ocsm_parentid").value);
					executeQuery(parentorgid,BeanArray[0],"ocsm_email","jsplib//loadData.jsp","n","GEN");	
					if(getResultData!="")
					{
						if(getResultData=='N')
						{
							validFlag=1;
							validFieldFlag=1;
							showAlert("Parent Of This Organization Have Account Applicable No","","",1);
							document.getElementById("ocsm_accappl").value='N';
							document.getElementById("Accountininfo").disabled=true;
							Ctrl.focus();
						}
					}
				}
			}
			else if(Ctrl.value=='N')
			{
				if(exeQryFlag==1)
				{
					var valueStr=document.getElementById("ocsm_chartid").value;
					executeQuery(valueStr,BeanArray[0],"ocsm_accappl","jsplib//loadData.jsp","n","GEN");	
					if(getResultData!="")
					{
						showAlert("Transaction Is Done For This Organization","","",1);
						Ctrl.focus();
					}
				}
				if(document.getElementById("ocsm_entrystatus").value!='A')
					document.getElementById("Accountininfo").disabled=true;
			}
		}
		
	}

}

function execute (res)
{
	var xmlnm=trim(res)+"#";
	var xmlnm = xmlnm.split("#");
	getResultData=xmlnm[1];	
		if (orgflg==0 && sorm=="")//------25/8/10
			sorm=xmlnm[1];
		if(orgflg==1 && cntcomp==0)
			cntcomp=xmlnm[1];	
		if(orgflg==2 && p_app=="")
			p_app=xmlnm[1];
		if(orgflg==3 && afi_con=="")
			afi_con=xmlnm[1];			
		if(cntpar==0 && document.getElementById("ocsm_type").value =="P" && xmlnm[1]>=1 && p_app=="N")
			cntpar=xmlnm[1];					
		
		
	//window.status="fieldobj "+fieldobj.id+" curobj "+curobj.id;
	if (res.toUpperCase().indexOf('EXCEPTION') != -1 )
	{
		getResultData="";
		if (fieldobj.id != "ocsm_chartid" && fieldobj.id != "ocsm_type" &&  fieldobj.id != "ocsm_shortname" &&  fieldobj.id != "ocsm_accappl")
		{
			valStr="";
			if(fieldobj.id=="ocsm_parentid")
			{
				document.getElementById("ocsm_parenttitle").value = "";
				document.getElementById("ocsm_parentid").value = "";
				document.getElementById("ocsm_parentid").focus();
			}
			validFlag=1;
			validFieldFlag=1;
			showAlert("3006^","","",1);
			fieldobj.focus();
		}
		/*else if(fieldobj.id == "ocsm_chartid" && shrFlg==1)
		{
			valStr="";
			shrFlg=0;
			document.getElementById("ocsm_title").value="";
		}*/
		else
			valStr="";
		return;
	}
	if (xmlnm[1].indexOf(bean[0])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],null);		// XmlFile	- created at server side for grid
		exeQryFlag=1;
		document.getElementById("ocsm_chartid").disabled=true;
		xmlFileArray[0]=xmlnm[1];
		document.getElementById("Save").disabled=false;
		if(document.getElementById("ocsm_accappl").value=="Y")
			document.getElementById("Accountininfo").disabled=false;
		document.getElementById("Show_Tree").style.display = '';
		document.getElementById("Show_Tree").disabled=false;
		//document.getElementById("ocsm_title").focus();
		/*if(document.getElementById("ocsm_title").value!="")
		{
		document.getElementById("ocsm_title").disabled=true;
		//document.getElementById("ugh_parentgrp").focus();
		}
*/
	}
	/*else if (document.getElementById("ocsm_type").value !="" && xmlnm[1].indexOf(trim(document.getElementById("ocsm_type").value))!= -1 && tfl==1)	
	{
		valStr=xmlnm[1].split("~");
		if(valStr!="" && valStr!="null")
		{
			document.getElementById("ocsm_chartid").value=valStr[1];
			document.getElementById("ocsm_title").value=valStr[2];
		}

	}*/
	else if (document.getElementById("ocsm_city").value !="" && xmlnm[1].indexOf(trim(document.getElementById("ocsm_city").value))!= -1)	
	{
		valStr=xmlnm[1].split("~");
		document.getElementById("ocsm_citydesc").value=valStr[1];
		//valStr="";
	}
	else if (document.getElementById("ocsm_chartid").value !=""  && tfl==1)	
	{
		valStr=xmlnm[1]; 
		tfl=0;
		if(valStr.indexOf("\n")!=-1)
		valStr=valStr.substring(0,valStr.indexOf("\n")-1);
		
		if(valStr!=trim(document.getElementById("ocsm_chartid").value))
		{
			if(document.getElementById("ocsm_type").value=="L")//-----
			{
			validFlag=1;
			validFieldFlag=1;
			
				showAlert("3009^","","",1);
			//fieldobj.focus();
			//location.replace("orgchart_mst_gen_frm.jsp");
			document.getElementById("ocsm_type").focus();
			}			
		}		
		
		
	}
	else if (document.getElementById("ocsm_chartid").value !="" && xmlnm[1].indexOf(trim(document.getElementById("ocsm_chartid").value))!= -1 && fieldobj.id == "ocsm_chartid")	
	{
		valStr=xmlnm[1];
		if(valStr!="" && valStr!="null" && comflg!=1)
		{
			valStr="";
			Ctrl=fieldobj;
			fl=1;
			validFlag=1;
			validFieldFlag=1;
			showAlert("4018^","","",1);
			location.replace("orgchart_mst_gen_frm.jsp");
			document.getElementById("ocsm_chartid").focus();
			/*fieldobj=document.getElementById("ocsm_chartid");
			document.getElementById("ocsm_chartid").disabled=false;
			document.getElementById("ocsm_chartid").value="";
			document.getElementById("ocsm_chartid").focus();
			document.getElementById("ocsm_title").value="";
			document.getElementById("ocsm_shortname").value="";
			document.getElementById("ocsm_details").value="";
			document.getElementById("ocsm_parentid").value="";
			document.getElementById("ocsm_parenttitle").value="";
			document.getElementById("ocsm_address").value="";
			document.getElementById("ocsm_city").value="";
			document.getElementById("ocsm_citydesc").value="";
			document.getElementById("ocsm_phones").value="";
			document.getElementById("ocsm_fax").value="";
			document.getElementById("ocsm_email").value="";
			document.getElementById("ocsm_website").value="";*/
		}
		else
		fl=0;
	}
	else if (document.getElementById("ocsm_parentid").value !="" && xmlnm[1].indexOf(trim(document.getElementById("ocsm_parentid").value))!= -1)	
	{			
		valStr=xmlnm[1].split("~");
		document.getElementById("ocsm_parenttitle").value=valStr[1];
		//valStr="";		
	}	
	else
	valStr=xmlnm[1];

//-----------------7/9/2010
	if((document.getElementById("ocsm_type").value=="C" || document.getElementById("ocsm_type").value=="P") && com==0)
		comExist=xmlnm[1];

}

function callcurobj(curobj)
{
	//getcurfld(curObj);
	tempobj=curobj;

	if((curobj.id)!=(fieldobj.id) && validFlag !=0)
	{
		//window.status="fieldobj "+fieldobj.id+" curobj "+curobj.id;
		validFieldFlag=1;
		fieldobj.focus();
	}
	else
	validFieldFlag=0;

	/*if(curobj.id == 'ocsm_shortname' )
	{
		if(document.getElementById("ocsm_type").value=="L")
		{
		tfl=1;
		alert("---"+valStr);
		valStr="";
		executeQuery("",BeanArray[0],"ocsm_shortname","jsplib//loadData.jsp","n","GEN");	
		}
	}*/
	if(curobj.id == 'ocsm_parentid' )
	{
		if(document.getElementById("ocsm_type").value=="L")
		{
			document.getElementById("ocsm_parentid").value="";
			document.getElementById("ocsm_parentid").disabled=true;
			document.getElementById("ocsm_parenttitle").disabled=true;
		}
	}
}

function myKeyListener(e,key)
{	
	keyval=key;
	if(e == 'ocsm_chartid')
	{
		valStr=document.getElementById("ocsm_type").value;
	}
	if(e == 'ocsm_parentid')
	{
		//valStr=document.getElementById("ocsm_chartid").value;
		if(document.getElementById("ocsm_type").value == "C")
		valStr="L"+"~"+document.getElementById("ocsm_chartid").value;
		else if(document.getElementById("ocsm_type").value == "P")
		valStr="C"+"~"+document.getElementById("ocsm_chartid").value;
		else if(document.getElementById("ocsm_type").value == "S")
		valStr="P"+"~"+document.getElementById("ocsm_chartid").value;
		else if(document.getElementById("ocsm_type").value == "M")
		valStr="S"+"','"+"M"+"~"+document.getElementById("ocsm_chartid").value;
		else if(document.getElementById("ocsm_type").value == "A")
		valStr="L','C','P"+"~"+document.getElementById("ocsm_chartid").value;
	}
	return valStr;
}
function save_fun()
{
 	var j;
	var validformflag=0;
	var noOfFld=0;
	while(BeanArray[''+"0"+'*'+noOfFld])
	{	
		noOfFld=noOfFld+1;
	}
	if(document.getElementById("ocsm_type").value=="M")
	{
		noOfFld=noOfFld-7;
	}
	else if(document.getElementById("ocsm_type").value=="T")
	{
		noOfFld=noOfFld-12;
	}
	for(j=0;j<noOfFld-5;j++)
	{	
		validFlag=0;
		var ob=document.getElementById(BeanArray[''+0+'*'+j]);
		ob.disable=false;
		if (ob.id=="ocsm_type" && ob.value=="L")
		{
			BeanArray[''+0+'*'+6+'*'+11]='n';
		}
		else
		{
			BeanArray[''+0+'*'+6+'*'+11]='y';			
		}
		//alert(ob);
		callValidate(ob);
		window.status=fl+"--"+ob.id;
		if(fl==1)
		{		
		validformflag=1;
		break;
		}
		if(validFlag!=0)
		{		
			validformflag=1;
			ob.focus();
			break;
		}
		//alert('validFlag '+validFlag);
	}
	if(validformflag==0 && fl==0)
	{
		if(showAlert("1501^","","",2))
		{
			enableAll(FormObj);	
			var valInitial=document.getElementById("ocsm_chartid").value;
			showAlert("1502^"," "+valInitial,"",1);
			if(exeQryFlag==0 && document.getElementById("ocsm_accappl").value=='Y')
			{
				var orgid = trim(document.getElementById("ocsm_parentid").value);
				var frm = 'O';
				executeQuery(orgid,BeanArray[0],"ocsm_website","jsplib//loadData.jsp","n","GEN");	
				if(getResultData!="")
				{
					var acc_str=getResultData.split("~");
					for(var i=0;i<acc_str.length;i++)
					{
						var acc = acc_str[i];
						location.replace("../../AFI/jspservlet/callPlant_Accinsrt.jsp?&orgid="+orgid+"&acc="+acc+"&frm="+frm);
					}
				}
			}
			location.replace("orgchart_mst_gen_frm.jsp");
			deleteXml(xmlFileArray);
		}
	}
}
function Acorgchartfun()
{
	var orgid=document.getElementById("ocsm_chartid").value;
	var orgshortname=document.getElementById("ocsm_shortname").value;
	var cityid=document.getElementById("ocsm_city").value;
	var cityname=document.getElementById("ocsm_citydesc").value;
	
	var acorgchart_array = new Object();
	acorgchart_array.orgid = orgid;
	acorgchart_array.orgshortname = orgshortname;
	acorgchart_array.cityid = cityid;
	acorgchart_array.cityname = cityname;
	
	var acorgchartfile = baseurl.substring(0,baseurl.indexOf("ERP")+3);
	acorgchartfile = acorgchartfile+"/GEN/jspservlet/acorgchart_ms1_gen_frm.jsp";
	var retval = window.showModalDialog(acorgchartfile,acorgchart_array,"dialogHeight: 45; dialogWidth: 65; dialogTop: 0; dialogLeft: 0; edge: Sunken; center: Yes; resizable: Yes; status: No; scroll:Yes;");
}

