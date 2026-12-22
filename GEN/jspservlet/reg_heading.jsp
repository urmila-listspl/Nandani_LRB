<%@page contentType="text/html" pageEncoding="UTF-8"%>

<link rel="stylesheet" href="../../csslib/common.css">
<link rel="STYLESHEET"  href="../../csslib/dhtmlXGrid.css">
<link rel="stylesheet" href="../../csslib/dhtmlXGrid_skins.css">

<script  src="../../jslib/grid/dhtmlXCommon.js"></script>
<script  src="../../jslib/grid/dhtmlXGrid.js"></script>	
<script  src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_selection.js"></script>
<script  src="../../jslib/grid/dhtmlXGridCell.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_srnd.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_start.js"></script>
<script src="../../jslib/grid/dhtmlXGrid_drag.js"></script>
<script src="../js/reg_heading.js"></script>
<!--<script src="../../jslib/library.js"></script>-->
<script src="../../jslib/keyListener.js"></script>
<script src="../../jslib/gridFunctions.js"></script>
<script src="../../jslib/commonLibrary.js"></script>
 <html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
		<title>Regional Heading Parameter</title>
	</head>
	     <body class="form_bgcolor"   onLoad="doOnProgramLoad()">
		<form name="reg_heading" id="reg_heading" method="post" action="../../jsplib/commonSaveData.jsp" accept-charset="UTF-8" >
		<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
		
		  <table  width="575" border="1" align="center">
		      <tr> 
			      <td  align="right" > <input name="add_row" id="add_row" type="button" 
					value="Add New" class="for_smallbutton"      onclick="addRowInGrid('reg_head_par')" /></td>
		        </tr>
		     <tr>
				   <td>
					<div name="reg_head_par" id="reg_head_par" height="300" width="575"></div>
				  </td>
				</tr>
		  </table>
		  <p> </p>
		<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
		<table id="hidden_tab" name="hidden_tab" style="display:none"></table>
		</form>
	</body>
</html>
