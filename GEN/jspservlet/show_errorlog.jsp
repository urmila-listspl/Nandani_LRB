<%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","show_errorlog.xml"); 
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/show_errorlog.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Show Error Log</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="show_errorlog" name="show_errorlog" method="post" action="../../jsplib/commonSaveData.jsp">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		<br>
			<center>
			<table border="1px" bordercolor="#B1C3BE">
				<tr class="for_tabledata_left">
					<td>
						<lable id="lbl_select">Select</lable>
						<input name="solve_select" id="solve_select" type="checkbox" onClick="doOnselect(this)">
						<input name="clearErrorLogBut" id="clearErrorLogBut" type="button" value="Clear Log"  class="for_largebutton" onClick="clearErrorLogFun()">
					</td>
				</tr>
				<tr>
					<td>
						<div id="errorlog" name="errorlog" width="900px" height="300px" bordercolor="#CCCCCC">
						</div>
					</td>
				</tr>
				<tr>
					<td>
						<div id="errorlog_PagingArea" name="errorlog_PagingArea">
						</div>
					</td>
				</tr>
			</table>
			</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab">
		</table>
	</form>
</body>
</html>