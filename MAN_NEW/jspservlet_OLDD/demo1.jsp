<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%	
try
{
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","demo1.xml");
}catch(Exception e){}
%>
 <html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<link rel="stylesheet" href="../../csslib/common.css">
		<title>demo1</title>
		<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
		<script src="../js/demo1.js"></script>
	</head>
	<body class="form_bgcolor"   onLoad="doOnProgramLoad()">
	<form name="demo1" id="demo1" method="post" action="../../jsplib/commonSaveData.jsp" accept-charset="UTF-8">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		<center>
			<table class="for_tabledata_left">
			<tr>
				<td class="for_tabledata_right">
					<label id="lbl_demoid">ID</label>					
				</td>
				<td>
					<input name="demoid" id="demoid" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				</td>
				<td class="for_tabledata_right">
					<label id="lbl_demoname">Name</label>	
				</td>
				<td>				
			    	<input name="demoname" id="demoname" class="smallcodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
						
				</td>
			</tr>
		  </table>
				<table>
				<tr>
					<td class="for_tabledata_right">
						<input name="addrow" id="addrow" type="button" Value ="Add Row" class="for_smallbutton" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="addRow()">	
					</td>
				</tr>
				<tr>
					<td>
						<div id="demotlr" name="demotlr" height="200" width="500">
						</div>
					</td>
				</tr>
				
			</table>
			
		  </center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
			<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
	</form>
</body>
</html>