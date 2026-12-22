<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<script  src="../../jslib/grid/dhtmlXGrid.js"></script>	
<script  src="../../jslib/grid/dhtmlXCommon.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_selection.js"></script>
<script  src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_srnd.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_start.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_drag.js"></script>
<script  src="../js/usergroup_hdr_gen_frm.js"></script>
<script src="../../jslib/grid/dhtmlXTree.js"></script>	
<script src="../../jslib/grid/dhtmlXTreeGrid.js"></script>
<script src="../../jslib/keyListener.js"></script>
<script  src="../../jslib/library.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<link rel="stylesheet" type="text/css" href="../../csslib/dhtmlXGrid.css">
<link rel="stylesheet" href="../../csslib/common.css">
<link rel="stylesheet" type="text/css" href="../../csslib/dhtmlXTree.css">

<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
	<title>User Group</title>
</head>
	<body class="form_bgcolor" onload="doOnLoad()">
		<form id="usergroup_hdr_gen_frm" name="usergroup_hdr_gen_frm" method="post" action="../../jsplib/saveData.jsp">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false"/>
            <table width="78%" border="0px" align="center" cellpadding="1" cellspacing="0" class="for_tabledata_right" id="usergroup_hdr_gen">
				<tr>
					<td  width='30%'>
						<label id="utype">Group Type</label>
					</td>
				  <td class="for_tabledata_left" colspan='3'>
						<select name='ugh_type'class="largecodechar_property" id='ugh_type' >
							<option value='PURCH' selected>Purchase</option>
							<option value='PPC'>Production Planning</option>
							<option value='DSGN'>Design</option>
							<option value='MATLREQ'>Material Requisition</option>
							<option value='WO'>Work Order</option>
				      </select>
				  </td>
                </tr>
                <tr >
					<td  width='30%'>
						<label id="gcode">Group Code</label>
					</td>
					<td colspan='3' class="for_tabledata_left" >
						<input type="text" id='ugh_grpcode' name='ugh_grpcode' class="largecodechar_property" maxlength="32" onBlur="callValidate(this)" onFocus="callcurobj(this)">   
						<input type="text" name="ugh_title" id="ugh_title" class="nmordesc_property" onBlur="callValidate(this)" onFocus="callcurobj(this)">
					</td>
				</tr>
				<tr>
					<td  width='30%'>
						<label id="pgrp">Parent Group</label>
					</td>
					<td colspan='3' class="for_tabledata_left">
						  	<input type="text" id="ugh_parentgrp" name="ugh_parentgrp" class="largecodechar_property" onBlur="callValidate(this)" onFocus="callcurobj(this)">
						  	<input type="text" name="ugh_parentgrptitle" id="ugh_parentgrptitle" class="nmordesc_property" onFocus="callcurobj(this)" onBlur="callValidate(this)">
					</td>
				</tr>
				<tr>
					<td>
						<input type="hidden" id="ugh_entryby" name="ugh_entryby">
						<input type="hidden" id="ugh_entrydate" name="ugh_entrydate">
						<input type="hidden" id="ugh_authby" name="ugh_authby">
						<input type="hidden" id="ugh_authdate" name="ugh_authdate">
						<input type="hidden" id="ugh_entrystatus" name="ugh_entrystatus">
					</td>
				</tr>
		</table>
		<table id="usergroup_tlr_gen" class="for_table" border="1"  bordercolor="#B1C3BE" cellpadding="1" cellspacing="0" align="center">
			<tr>
				<td colspan='4'>
				<div id='usergroup_tlr' height="325" width="450">
					  <div align="center"><span class="style1"></span> </div>
				</div>
			  </td>
            </tr>
		  </table>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"/>
	  	<table id="hidden_tab">
		</table>
	</form>
</body>
</html>