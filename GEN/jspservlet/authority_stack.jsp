<%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//GEN//","authority_stack.xml");
%>
<html>
<head>
<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
<script src="../js/authority_stack.js"></script>

<title>Authority Stack</title>
</head>
	<body class="form_bgcolor"   onLoad="doOnProgramLoad()">
		<form name="authority_stack" id="authority_stack" method="post" action="../../jsplib/commonSaveData.jsp" accept-charset="UTF-8">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
			<center>
			<table class="for_tabledata_center">
				<tr>
					<td>
						<div id="authstack" name="authstack" width="1000" height="300" bordercolor="#CCCCCC">
						</div>
					</td>
				</tr>
				<tr class="for_tabledata_left">
					<td>
						<label id="lbl_aus_progname">Program Name</label>							
						<input name="aus_progname" id="aus_progname" class="nmordesc_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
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