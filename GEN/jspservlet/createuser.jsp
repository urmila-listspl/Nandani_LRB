<%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","createuser.xml"); 
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/createuser.js"></script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Create User</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="createuser" name="createuser" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	<center>
	<table width='986px'>
				<tr align='left'>
					<td align="left">Users</td>
				</tr>
				<tr>
					<td>
						<div id="users_mst_gen" name="users_mst_gen"  width="840" height="280" bordercolor="#CCCCCC">
						</div>
					</td>
				</tr>
	</table>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>
	</center>
	</form>
</body>
</html>