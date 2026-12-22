<html>
<head>
<title>Officer Authorization</title>
</head>
	<link rel="stylesheet" type="text/css" href="../../csslib/common.css">
	<link rel="stylesheet" href="../../csslib/dhtmlXGrid.css">
	<!-- form specific -->
	<script src="../../jslib/grid/dhtmlXCommon.js"></script>
	<script src="../../jslib/grid/dhtmlXGrid.js"></script>	
	<script src="../../jslib/grid/dhtmlXGridCell.js"></script>	
	<script src="../../jslib/keyListener.js"></script>
	<script src="../../jslib/gridFunctions.js"></script>
	<script src="../js/officer_authorization_gen.js"></script>
	<script src="../../jslib/library.js"></script>

<body class="form_bgcolor" onLoad="doOnLoad()">
		<form action="../../jsplib/saveData.jsp" method="post" name ="officer_authorization_gen" id="officer_authorization_gen">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false" />
			<center>
			   <table>
			     <tr>
				 	<td><label id="lbl_mcode">Module Code</label></td>
					<td><input name="mcode" type="text" class="largecodechar_property" id="mcode" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled value="<%= request.getParameter("module") %>"></td>
					<td><input name="mname" type="text" class="nmordesc_property" id="mname" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				 </tr>
				 <tr>
				 	<td><label id="lbl_pcode">Program Code</label></td>
					<td><input name="pcode" type="text" class="largecodechar_property" id="pcode" onBlur="callValidate(this)" onFocus="callCurrentObject(this)"></td>
					<td><input name="pname" type="text" class="nmordesc_property" id="pname" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				 </tr>
				 <tr>
				 	<td><label id="lbl_ocode">Organization Code</label></td>
					<td><input name="ocode" type="text" class="largecodechar_property" id="ocode" onBlur="callValidate(this)" onFocus="callCurrentObject(this)"></td>
					<td><input name="oname" type="text" class="nmordesc_property" id="oname" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				 </tr>
				 <tr>
				 	<td><label id="lbl_ocode">User Code</label></td>
					<td><input name="ucode" type="text" class="largecodechar_property" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" id="ucode"></td>
					<td><input name="uname" type="text" class="nmordesc_property" id="uname" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				 </tr>
				 <tr>
				 	<td><label id="lbl_ocode">Auto Refresh Time(in Sec)</label></td>
					<td><input name="rtime" type="text" class="largecodechar_property" id="rtime" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" value="10"></td>
					<td><input type="hidden" id="module" name="module" value="<%= request.getParameter("module") %>"></td>
				 </tr>
			   </table>
			   <input type="button" name="refresh" id="refresh" onClick="load_date()" class="for_largebutton" value="Fetch Data">
			   <table border="1px" bordercolor="#B1C3BE" align="center">
				<tr>
					<td colspan="4" align="center">
						<div id="gridbox" width="940px" height="200px" allign="center"  bordercolor="#CCCCCC"></div>
					</td>
				</tr>
			   </table>
			   
			</center>
			<jsp:include page="../../jsplib/footer_frm.jsp" flush="true" />
		</form>
		<table id="hidden_tab"></table>
		
</body>
</html>
