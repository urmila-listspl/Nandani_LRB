<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%
try{
String path=(String)session.getAttribute("p_path");
String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"/config/MAN/","15_qry.xml");
}catch(Exception e){System.out.println(e.toString());}
%>
<html>
	<head>
		<jsp:include page="../../jsplib/header_lib.jsp"></jsp:include>
		<link rel="stylesheet" href="../../csslib/common.css">
		<script src="../js/15_qry.js"></script>
		<script src="../js/15_qry_extra.js"></script>
		<title>SMA REPORT</title>
	</head>
	<body class="form_bgcolor" onLoad="doOnProgramLoad()">
		<form name="15_qry" id="15_qry"method="post" action="../../jsplib/commonSaveData.jsp" accept-charset="UTF-8">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<br>
			<br>
			<div  mode="top" id="a_tabbar" oninit="onTabInt()"  tabheight="35" tabstyle="modern" class="dhtmlxTabBar" imgpath="../../jslib/dhtmlxSuite_v44_pro/codebase/imgs/"   style="width:100%; height:70%;" >
			<div id="queryParameter" name="Query Parameter" style="height:100%" class="form_bgcolor"> 
				<center>
			<br>
			<table align="center">
				<tr class="for_tabledata_left">
					<td class="for_tabledata_right">
					<label id='lbl_dsa_date'>DSA_DATE</label>
					<input name='dsa_date' id='dsa_date' type='text'  onFocus='doOnFieldFocus(this)' onBlur='doOnFieldBlur(this)' class='nmordesc_property'>
					</td>
				</tr>
				<tr class="for_tabledata_left">
					<td class="for_tabledata_right">
					<label id='lbl_sanc_amt'>sanc_amt</label>
					<input name='sanc_amt' id='sanc_amt' type='text'  onFocus='doOnFieldFocus(this)' onBlur='doOnFieldBlur(this)' class='nmordesc_property'>
					</td>
				</tr>
				<tr class="for_tabledata_left">
					<td class="for_tabledata_right">
					<label id='lbl_branch_code'>branch_code</label>
					<input name='branch_code' id='branch_code' type='text'  onFocus='doOnFieldFocus(this)' onBlur='doOnFieldBlur(this)' class='nmordesc_property'>
					</td>
				</tr>
				</table>
			<table align="center">
				<tr>
					<td class="for_tabledata_center">
					<input name="fetchdata" id="fetchdata" type="button" Value="Fetch Data" class="for_smallbutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="fetchData()">
					<input name='queryCode' id='queryCode' type='hidden' Value='15'>
					<input name='module' id='module' type='hidden' Value='MAN'>
					<input name='columnlink' id='columnlink' type='hidden'>
					</td>
				</tr>
				</table>
				</center>
				</div>
				<div id="dataForm" name="Data Form" style="height:100%" class="form_bgcolor">
				<center>
			<br>
			<br>
			<table align="center">
				<tr>
					<td>
					<div id='query_table' name='query_table' style='width:1024px; height:350px' >
					</div>
					</td>
				</tr>
					</table>
			<table align="center">
				<tr>
					<td>
					<div id='query_table_PagingArea' name='query_table_PagingArea' style='width:1024px;'>
					</div>
					</td>
				</tr>
				</table>
			</center>
			</div>
		</div>
			<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab">
		</table>
		</form>
	</body>
	</html>