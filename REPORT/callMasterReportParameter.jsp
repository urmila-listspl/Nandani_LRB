<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import= "java.io.*"%>
<%@page import= "java.lang.Integer"%>
<script src="../jslib/keyListener.js"></script>
<script src="../jslib/library.js"></script>
<link rel="stylesheet" href="../csslib/common.css">

<script language="javascript">
	var sysyear=new Array();
	sysyear[0]='bom_id';
	sysyear[1]='bom_title';
	var XmlFile;
	var dictFile;	
	var BeanArray;
	var LabelBean;
	var valStr="";
	var frmYear;
	var frmNo;
	var frmNo1;
	var fieldObj;
	var getResultData="";
function doOnload()
{
	XmlFile = "../config/MIM/callmasterReportParameter.xml";
	dictFile = "../config/english_DICT.xml";
	BeanArray = createFormBean("",XmlFile,"T");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
	document.getElementById("companylogo").src="../images/javalogo.gif";
	fieldObj=document.callmasterReportParameter.rpt_id;
	setFormTitle(document.getElementById("param").value+" Report");
	document.getElementById("frm_name").value=document.getElementById("param").value+" Report";
	if(document.getElementById("frm_name").value=='Bill 0f Materials Report')
	{
		document.getElementById("lbl_balof").innerHTML="";
		document.getElementById("mtlbal_ofbal").style.display="none";
		document.callmasterReportParameter.rpt_id.id="bom_id";
		document.callmasterReportParameter.rpt_title.id="bom_title";
		document.callmasterReportParameter.rpt_id.focus();
	}
	else if(document.getElementById("frm_name").value=='Material Opening Balances Report')
	{
		document.getElementById("lbl_rpt_parameter").innerHTML="Organization/Subcontractor Id"; 
		document.callmasterReportParameter.rpt_id.id="org_id";
		document.callmasterReportParameter.rpt_title.id="org_title";
		document.callmasterReportParameter.mtlbal_ofbal.focus();
	}
	//gridButtonVisible(false);
	//document.forms[0].Save.style.display = 'none';
}
function doOncick()
{
	var reportname=document.getElementById('param').value;
//	alert(reportname);
	if(document.getElementById('rpt_id').value=="")
	{
			alert('Please Enter All Fields');
	}
	else if(reportname=="Bill 0f Materials")
	{
		var b_id=trim(document.getElementById('rpt_id').value);
		location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&bomid="+b_id);
	}
	else if(reportname=="Material Opening Balances")
	{
		var b_ofbal=trim(document.getElementById('mtlbal_ofbal').value);
		var b_id=trim(document.getElementById('rpt_id').value);
		var matwith=document.getElementById('rpt_matwith').value;
		/*if(document.getElementById('rpt_matwith').value=='A')
			matwith=-1;
		else
			matwith=0;*/
		location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&ofbal="+b_ofbal+"&orgid="+b_id+"&matwith="+matwith);
	}
	else
	{
		alert('Data Not Found');
	}		
}
function myKeyListener(e,key)
{   
	var valStr="";
	if(document.getElementById("frm_name").value=='Material Opening Balances Report')
	{
		if (document.getElementById("mtlbal_ofbal").value=="S")
		{
			valStr = "~"+"2";
		}
		else if (document.getElementById("mtlbal_ofbal").value=="O" )
		{
			valStr = "P','C','S','M~"+"1";
		}
	}
	return valStr;
}
function callCurrentObject(curObj)
{
     getcurfld(curObj);
     if(((curObj.id) != (fieldObj.id)) && (validFlag != 0))
     {
          validFieldFlag=1;
		  fieldObj.focus();
		  fieldObj.select();
     }
	 else
	 {
		 validFieldFlag=0;
	 }
}
function callValidate(Ctrl)
{
	var valid;
	var val="";
	fieldObj = Ctrl;
	validFlag = 0;
	valid=validate(Ctrl.id,Ctrl.value);
	if(!valid)
	{
		validFlag=1;
		validFieldFlag=1;
		fieldObj.focus();
		return;
	}
	else
	{
		if(Ctrl.id=='bom_id' && trim(document.getElementById('bom_id').value)!="")
		{
			val = trim(document.getElementById('bom_id').value);
			executeQuery(val,BeanArray[0],"bom_id","jsplib//loadData.jsp","n","MIM");	
			if (getResultData!="")
			{
				var getResultData1 = getResultData[1].split("~");
				document.getElementById('bom_title').value=getResultData1[1];
			}
		}
		else if(Ctrl.id=='org_id' && trim(document.getElementById('org_id').value)!="")
		{
			val = trim(document.getElementById('org_id').value);
			if (document.getElementById("mtlbal_ofbal").value=="S")
			{
				val = val+"~"+"2";
			}
			else if (document.getElementById("mtlbal_ofbal").value=="O" )
			{
				val = val+"~"+"1";
			}
			executeQuery(val,BeanArray[0],"org_id","jsplib//loadData.jsp","n","MIM");	
			if (getResultData!="")
			{
				var getResultData1 = getResultData[1].split("~");
				document.getElementById('org_title').value=getResultData1[1];
			}
		}
	}
}	
function execute(res)
{
	getResultData=res.split("#");
	//alert(res+"****************");
}
</script>
<html>			
	<head>
		<title>Master Report Generation Document</title>
	</head>		
	<body class="form_bgcolor" onLoad="doOnload()">
		<form name="callmasterReportParameter"  id="callmasterReportParameter" method="post" action="" class="form_bgcolor">
			<jsp:include page="../jsplib/header_frm.jsp" flush="true"/>
			<br><br>
			<table></table>
			<table width="100%" align="center" class="for_tabledata_right" >
				<tr >
					<td width="31%" ><label id="lbl_balof">Balance Of</label></div></td>
					<td width="16%" class="for_tabledata_left" >
						<select id="mtlbal_ofbal" name="mtlbal_ofbal" class="largecodechar_property">
							<option value="O">Own Organization</option>
							<option value="S">Subcontractor</option>
						</select>
					</td>
					<td colspan="2"></td>
				</tr>
				<tr >
					<td width="31%" ><label id="lbl_rpt_parameter">Bom Id</label></div></td>
					<td width="16%" class="for_tabledata_left"><input name="rpt_id" id="rpt_id"  type="text" class="largecodechar_property" onFocus="callCurrentObject(this)"  onBlur="callValidate(this)"></td>
					<td width="47%" class="for_tabledata_left"><input name="rpt_title" id="rpt_title" type="text" class="nmordesc_property" disabled></td>
					<td width="1%"></td>
				</tr>
				<tr>
					<td width="31%" ><label id="lbl_rpt_matwith">Materials With</label></div></td>
					<td>
					  <div align="left">
						    <select name="rpt_matwith" id="rpt_matwith">
				              <option value="N">Non Zero Stock Only</option>
				              <option value="A">All</option>
			            </select>
		            </div></td>
				</tr>
				<tr align="center">
					<td colspan="4" align="center">
						<input type="button"  name="rpt_genrpt" id="rpt_genrpt" value="Generate Report" onClick="doOncick()" class="for_largebutton">
						<input type="button"  name="Reset"  id="Reset" value="Reset" class="for_smallbutton" accesskey="R" onClick="resetForm_fun()">
						<input type="button" name="Return"  id="Return" value="Return" class="for_smallbutton" accesskey="U" onClick="returnToMenu()">
					</td>
					<td width="5%"><input type="hidden" id="param" name="param" value="<%=request.getParameter("report_name") %>"></td>
				</tr>
			</table>
			
			<br><br><br>
			<!--jsp:include page="../jsplib/footer_frm.jsp" flush="true"/-->
		</form>
	</body>
</html>