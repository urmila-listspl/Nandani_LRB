<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%
String path=(String)session.getAttribute("p_path");
String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"/config/MAN/","demo.xml");
%>
<jsp:include page="../../jsplib/header_lib.jsp"></jsp:include>
<link rel="stylesheet" href="../../csslib/common.css">
<script src="../js/demo.js"></script>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Demo</title>
	</head>
	<body class="form_bgcolor"   onLoad="doOnProgramLoad()">
		<form name="demo" id="demo"method="post" action="../../jsplib/commonSaveData.jsp" accept-charset="UTF-8">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<div id="data_tabbar" class="dhtmlxTabBar" imgpath="../../codebase/imgs/" oninit="onTabInt()" style="width:100%px; height:100%;">
				<div id="dataGrid" name="Data Grid" style="width:100%; height:100%;">
				<center>
			<br>
			<table border="1px" bordercolor="#B1C3BE" class="for_tabledata_center">
				<tr class="for_tabledata_left">
					<td>
					<label id="lbl_dfh_formatcode">Format</label>
					<input name="dfh_formatcode" id="dfh_formatcode" value="DEMO" type="text"  class="smallcodechar_property" disabled>
					<input name="dfh_formatname" id="dfh_formatname" value="Demo" type="text" class="nmordesc_property" disabled>
					</td>
					<td class="for_tabledata_right">
					<input name="addrow" id="addrow" type="button" Value="Add New" class="for_smallbutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="addRow()">
					<input name="fetchdata" id="fetchdata" type="button" Value="Fetch Data" class="for_smallbutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="fetchFilterData()">
					</td>
				</tr>
					</table>
			<table border="1px" bordercolor="#B1C3BE" class="for_tabledata_center">
				<tr>
					<td>
					<div id="demomst" name="demomst" width="440px" height="300px" bordercolor="#CCCCCC">
					</div>
					</td>
				</tr>
					</table>
				</center>
				</div>
				<div id="dataForm" name="Data Form" style="width:100%; height:100%;">
				<center>
			<br>
			<br>
			<table class="for_tabledata_center">
				<tr>
					<td class="for_tabledata_right">
						<label id="lbl_mstcode">Code</label>
					</td>
					<td class="for_tabledata_left">
						<input type="text" name="mstcode" id="mstcode" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="nmordesc_property"
>
					</td>
				</tr>
				<tr>
					<td class="for_tabledata_right">
						<label id="lbl_mstname">name</label>
					</td>
					<td class="for_tabledata_left">
						<input type="text" name="mstname" id="mstname" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" class="nmordesc_property"
>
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