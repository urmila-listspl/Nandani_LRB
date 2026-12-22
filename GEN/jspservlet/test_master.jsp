<%@page contentType="text/html" pageEncoding="UTF-8"%>

<link rel="stylesheet" href="../../csslib/common.css">

<script src="../../jslib/library.js"></script>
<script src="../js/test_master.js"></script>
<script src="../../jslib/keyListener.js"></script>

<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>City Entry</title>
	</head>
	<body class="form_bgcolor" class="form_bgcolor" onLoad="doOnProgramLoad()">
		<form name="test_master" id="test_master" method="post" action="../../jsplib/saveData.jsp" >
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		<center>
		<table name="test_master" id="test_master" class="for_tabledata_right">
					<tr>
						<td>
							<label id="lbl_ctm_code">Code</label>						</td>
						<td class="for_tabledata_left">
							<input name="t_code" id="t_code" type="text" class="largecodechar_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">						</td>
					</tr>
					<tr>
						<td>
							<label id="lbl_ctm_name">Name</label>						</td>
						<td class="for_tabledata_left">
							<input name="t_name" id="t_name" type="text" class="nmordesc_property" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">						</td>
					</tr>
					<tr>
						<td>
							<input name="entby" id="entby" type="hidden">						</td>
						<td class="for_tabledata_left">
							<input name="entdt" id="entdt" type="hidden">						</td>
					</tr>
			</table>
		</center>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
		</form>
	</body>
</html>
