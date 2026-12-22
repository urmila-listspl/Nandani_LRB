<link rel="stylesheet" href="../../csslib/common.css">
<link rel="stylesheet" href="../../csslib/dhtmlXGrid.css">
<link rel="stylesheet" href="../../csslib/dhtmlXGrid_skins.css">

<script src="../../jslib/grid/dhtmlXCommon.js"></script>
<script src="../../jslib/grid/dhtmlXGrid.js"></script>
<script src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../jslib/keyListener.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<script src="../../jslib/library.js"></script>
<script src="../js/user_spalert_gen.js"></script>
<html>
<head>
<title>UserSpecific Alerts</title>
</head>
<body class="form_bgcolor" onLoad="doOnLoad()">
	<form method="post" action="../../jsplib/saveData.jsp" name="user_spalert_gen" id="user_spalert_gen">
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		<center>
		  <table>
		    <tr>
				<td><label id="lbl_entry_date">Entry Date</label></td>
				<td><input type="text" name="entry_date" id="entry_date" class="smallcodechar_property" onFocus="callCurrentObject(this)" onBlur="callValidate(this)"></td>
				
			</tr>
			<tr>
				<td><label id="lbl_ocode">User Code</label></td>
				<td><input name="lnu_usrcd" type="text" class="largecodechar_property" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" id="lnu_usrcd"></td>
				<td><input name="user_desc" type="text" class="nmordesc_property" id="user_desc" onBlur="callValidate(this)" onFocus="callCurrentObject(this)" disabled></td>
				<td><input type="hidden" name="module" id="module" value="<%= request.getParameter("module") %>"></td>
		  </table>
		 <center><input type="button" name="fetch_data"  value="Generate" id="fetch_data" class="for_largebutton" onFocus="callCurrentObject(this)" onClick="fetch_data123()"></center>
		 <table border="1px" bordercolor="#B1C3BE" align="center">
				<tr>
					<td colspan="4" align="center">
						<div id="gridbox" width="780px" height="200px" allign="center"  bordercolor="#CCCCCC"></div>
					</td>
				</tr>
		   </table>
		   <table id="hidden_tab" name="hidden_tab">
			</table>
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	</form>	
</body>
</html>
