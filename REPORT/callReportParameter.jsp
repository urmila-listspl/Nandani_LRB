<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import= "java.io.*"%>
<%@page import= "java.lang.Integer"%>
<script src="../jslib/library.js"></script>
<script src="../jslib/keyListener.js"></script>
<link rel="stylesheet" href="../csslib/common.css">

<script language="javascript">
	var sysyear=new Array();
	sysyear[0]='dmm_noteyear';
	sysyear[1]='mrp_planyear';
	sysyear[2]='woh_worunyear';
	sysyear[3]='mrh_mrqrunyear';
	sysyear[4]='wor_runyear';
	sysyear[5]='grt_runyear';
	sysyear[6]='roh_year';
	sysyear[7]='YetToBeCompleted_mim';
	sysyear[8]='rih_year';
	sysyear[9]='mth_year';
	sysyear[10]='pdh_year';
	sysyear[11]='poh_year';
	sysyear[12]='poh_year';
	sysyear[13]='dch_year';
	sysyear[14]='psch_year';
	var XmlFile;
	var	dictFile;	
	var	BeanArray;
	var	LabelBean;
	var valStr="";
	var	frmYear;
	var frmNo;
	var frmNo1;
	var fieldObj;
	function doOnload()
	{
		document.getElementById("lbl_podel").innerHTML="";
		document.getElementById("po_delschedule").style.display="none";
		XmlFile = "../config/MIM/callReport.xml";
		dictFile = "../config/english_DICT.xml";	
		BeanArray = createFormBean("",XmlFile,"T");
		LabelBean = createFormBean(dictFile,XmlFile,"L");
		document.getElementById("companylogo").src="../images/javalogo.gif";
		fieldObj=document.callreportparameter.rpt_dfrmyear;
		setFormTitle(document.getElementById("param").value+" Report");
		document.getElementById("frm_name").value=document.getElementById("param").value+" Report";
		if(document.getElementById('frm_name').value=='Caste CategoryWise Student Count')
		{
				
		}
		
		gridButtonVisible(false);
		document.forms[0].Save.style.display = 'none';
  	    document.callreportparameter.rpt_dfrmyear.focus();
	}
function doOncick()
{
		var reportname=document.getElementById('param').value;
		//alert(reportname);
		if(reportname=="Group Purchase Order")
		{
			if(document.callreportparameter.rpt_dfrmyear.value=="" || document.callreportparameter.rpt_dfrmno.value=="")
			{
				alert('Please Enter All Fields');
			}
		    else if(isNaN(document.callreportparameter.rpt_dfrmyear.value) || isNaN(document.callreportparameter.rpt_dfrmno.value))
			{
				alert('Please Enter Numbers In All Fields');
			}
			else
			{
			var fy=parseInt(document.getElementById('rpt_dfrmyear').value);
			var fn=parseInt(document.getElementById('rpt_dfrmno').value);
		//	var ty=parseInt(document.getElementById('rpt_dtoyear').value);
		//	var tn=parseInt(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(fy*100000000)+fn;
			var del=document.getElementById('po_delschedule').value;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno+"&del="+del);
		}
		
		}
		else if(reportname!= "Group Purchase Order")
		{
			if(document.callreportparameter.rpt_dfrmyear.value=="" || document.callreportparameter.rpt_dfrmno.value=="" || document.callreportparameter.rpt_dtoyear.value=="" || document.callreportparameter.rpt_dtono.value=="")
			{
				alert('Please Enter All Fields');
			}
			else if(isNaN(document.callreportparameter.rpt_dfrmyear.value) || isNaN(document.callreportparameter.rpt_dfrmno.value) || isNaN(document.callreportparameter.rpt_dtoyear.value) || isNaN(document.callreportparameter.rpt_dtono.value))
			{
				alert('Please Enter Numbers In All Fields');
			}
			else if(parseInt(document.callreportparameter.rpt_dfrmno.value) > (parseInt(document.callreportparameter.rpt_dtono.value)))
			{
				alert('From No Must Be Less Than To No');
			}
			else if(reportname=="Purchase Order")
			{
			var fy=parseInt(document.getElementById('rpt_dfrmyear').value);
			var fn=parseInt(document.getElementById('rpt_dfrmno').value);
			var ty=parseInt(document.getElementById('rpt_dtoyear').value);
			var tn=parseInt(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			var del=document.getElementById('po_delschedule').value;
//alert(from_gen_docno+'  '+to_gen_docno);
			wrkonload(from_gen_docno,to_gen_docno);
//alert('1010');
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno+"&del="+del);
			}
			else if(reportname=="Purchase Order Delivery Schedule")
			{
			var fy=parseInt(document.getElementById('rpt_dfrmyear').value);
			var fn=parseInt(document.getElementById('rpt_dfrmno').value);
			var ty=parseInt(document.getElementById('rpt_dtoyear').value);
			var tn=parseInt(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Product Dispatch")
			{
			var fy=parseInt(document.getElementById('rpt_dfrmyear').value);
			var fn=parseInt(document.getElementById('rpt_dfrmno').value);
			var ty=parseInt(document.getElementById('rpt_dtoyear').value);
			var tn=parseInt(document.getElementById('rpt_dtono').value);
			
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Product Partial Dispatch")
			{
			var fy=parseInt(document.getElementById('rpt_dfrmyear').value);
			var fn=parseInt(document.getElementById('rpt_dfrmno').value);
			var ty=parseInt(document.getElementById('rpt_dtoyear').value);
			var tn=parseInt(document.getElementById('rpt_dtono').value);
			
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Delivery Challan")
			{
			var fy=parseInt(document.getElementById('rpt_dfrmyear').value);
			var fn=parseInt(document.getElementById('rpt_dfrmno').value);
			var ty=parseInt(document.getElementById('rpt_dtoyear').value);
			var tn=parseInt(document.getElementById('rpt_dtono').value);
			
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Return Outward")
			{
			var fy=Number(document.getElementById('rpt_dfrmyear').value);
			var fn=Number(document.getElementById('rpt_dfrmno').value);
			var ty=Number(document.getElementById('rpt_dtoyear').value);
			var tn=Number(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Return Inward")
			{
			var fy=Number(document.getElementById('rpt_dfrmyear').value);
			var fn=Number(document.getElementById('rpt_dfrmno').value);
			var ty=Number(document.getElementById('rpt_dtoyear').value);
			var tn=Number(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Goods Receipt")
			{
			var fy=Number(document.getElementById('rpt_dfrmyear').value);
			var fn=Number(document.getElementById('rpt_dfrmno').value);
			var ty=Number(document.getElementById('rpt_dtoyear').value);
			var tn=Number(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Work Order Process")
			{
			var fy=Number(document.getElementById('rpt_dfrmyear').value);
			var fn=Number(document.getElementById('rpt_dfrmno').value);
			var ty=Number(document.getElementById('rpt_dtoyear').value);
			var tn=Number(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Material Reservation Or Dereservation")
			{
			var fy=Number(document.getElementById('rpt_dfrmyear').value);
			var fn=Number(document.getElementById('rpt_dfrmno').value);
			var ty=Number(document.getElementById('rpt_dtoyear').value);
			var tn=Number(document.getElementById('rpt_dtono').value);
			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
			else if(reportname=="Material Transfer")
			{
			var fy=Number(document.getElementById('rpt_dfrmyear').value);
			var fn=Number(document.getElementById('rpt_dfrmno').value);
			var ty=Number(document.getElementById('rpt_dtoyear').value);
			var tn=Number(document.getElementById('rpt_dtono').value);

			var from_gen_docno=(fy*100000000)+fn;
			var to_gen_docno=(ty*100000000)+tn;
			location.replace(document.URL.substring(0,(document.URL.lastIndexOf("/")+1))+"callReport.jsp?report_name="+reportname+"&frm="+from_gen_docno+"&to="+to_gen_docno);
			}
		}
		else
		{
			alert('Data Not Found');
		}		
	}
function myKeyListener(e,key)
	{   
		return "";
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
			if((Ctrl.name=="rpt_dfrmyear" || Ctrl.name=="rpt_dtoyear") && Ctrl.value!="")
			{
				if(Ctrl.value.length!=4)
				{
					validFlag=1;
					validFieldFlag=1;
					showAlert("1010^","","",1);
					fieldObj.focus();
					return;
				}
			}	
			
		}
}	

function wrkonload(frm,to)
{
//alert("in");
   baseurl=document.URL;
   var p = baseurl.lastIndexOf("/");   
   baseurl = baseurl.substr(0,p+1);  
//alert("in2");
 //   var key_code=document.getElementById("bham_code").value;
//alert("in2 "+key_code);
//	var br_table=document.getElementById("bham_brtable").value;
//alert("in2 "+br_table);

	//var key_vcol=document.getElementById("bham_keyvalcol").value;
//	var key_vdcol=document.getElementById("bham_keydesccol").value;
////alert("in3");   
    url=baseurl+"validate_PO_rpt.jsp?frm="+frm+"&to="+to;
	wrkData(url);
}
function wrkData(url)
{	//alert (url+"in wrkdata");
	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = process1;	
		req.open("GET", url, true);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange =  process1;		
			req.open("GET", url, true);
			req.send(null);
		}
	}
}
function process1()
{
	
	// only if req shows "complete"
		
	if(req.readyState == 4)
	{
		if(req.status == 200)
		{
		
		    
		    var res = req.responseText;
			res=trim(res);
			var nprpo;
			var nyr;
			var nno;
			var reclist=res.split("#");
//			var entbc=document.getElementById("emm_desg");
			for (i=0; i<reclist.length; i++)
			{
			if(reclist[i] !=0 )
			{
				nyr=parseInt(Number(reclist[i]/Math.pow(10,8)));
				nno=reclist[i]-nyr*100000000;
				if(nprno='')
				{
				nprno=nyr+'-'+nno;
				}
				else
				{
				nprno=nyr+'-'+nno+'   '+nprno;
				}				
//				var bclist=reclist[i].split("$");
//				var elEntOpt = document.createElement('option');
//				window.status=(bclist[0]+ "--"+bclist[1]);
//				elEntOpt.innerText =bclist[1];
//				elEntOpt.value =bclist[0];			
//				entbc.appendChild(elEntOpt);
			}
			}
			alert("These POs will not be printed: "+nprno);
		   //alert("Completed");
			
		}
		else
		{
             alert("Problem In Retrieving Data.Please Check The Server Connection...");
		}
		
	}
}

</script>
<html>			
	<head>
		<title>Report Generation Document</title>
	</head>		
	<body class="form_bgcolor" onLoad="doOnload()">
		<form name="callreportparameter"  id="callreportparameter" method="post" action="" class="form_bgcolor">
			<jsp:include page="../jsplib/header_frm.jsp" flush="true"/>
			<center>
			<br><br>
			<table width="100%" align="center" class="for_tabledata_center">
				<tr>
					<td width="31%"></td>
					<td width="15%"></td>
					<td width="7%"></td>
					<td width="12%"></td>
					<td width="35%"></td>
				</tr>
				<tr>
					<td></td>
					<td></td>
					<td align="right"><label>Year</label></td>
					<td align="center"><label>No</label></td>
					<td></td>
				</tr>
				<tr>
					<td></td>
					<td><div align="right"><label id="lbl_rpt_dfrmyear">Document From</label></div></td>
					<td><input name="rpt_dfrmyear"  type="text" maxlength="4" class="codenumber_property" onFocus="callCurrentObject(this)"  onBlur="callValidate(this)"></td>
					<td><input name="rpt_dfrmno"  type="text" class="codenumber_property" onFocus="callCurrentObject(this)"  onBlur="callValidate(this)"></td>
					<td></td>
				</tr>
				<tr></tr>
				<tr>
					<td></td>
					<td><div align="right"><label id="lbl_rpt_dtoyear">Document  To</label></div></td>
					<td><input name="rpt_dtoyear" type="text"  class="codenumber_property" onFocus="callCurrentObject(this)"  onBlur="callValidate(this)"></td>
					<td><input name="rpt_dtono" type="text" class="codenumber_property" onFocus="callCurrentObject(this)"  onBlur="callValidate(this)"></td>
					<td></td>
				</tr>
				<tr></tr>
				<tr></tr>
				<tr><td height="25" colspan="2" align="right"><label id="lbl_podel"> </label></td>
				<td height="25" colspan="2">
				<select name="po_delschedule" id="po_delschedule">
                  <option value="N">No</option>
                  <option value="Y">Yes</option>
                </select></td>
				</tr>				   
				<tr align="center">
					<td></td>
					<td colspan="3" align="center"><input name="rpt_genrpt" type="button" value="Generate Report" onClick="doOncick()"></td>
					<td><input type="hidden" id="param" name="param" value="<%=request.getParameter("report_name") %>"></td>
				</tr>
			</table>
			</center>
			<br><br><br>
			<jsp:include page="../jsplib/footer_frm.jsp" flush="true"/>
		</form>
	</body>
</html>