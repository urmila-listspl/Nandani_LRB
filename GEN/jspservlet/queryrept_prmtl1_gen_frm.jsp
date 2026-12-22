<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage=""%>
	<link rel="stylesheet" href="../../csslib/common.css">
	<link rel="stylesheet" href="../../gridV3_5/dhtmlx.css">

	<link rel="stylesheet" href="../../gridV3_5/dhtmlxTabbar/codebase/dhtmlxtabbar.css">

	<link rel="stylesheet" href="../../gridV3_5/dhtmlxGrid/codebase/dhtmlxgrid.css">
	<link rel="stylesheet" href="../../gridV3_5/dhtmlxCombo/codebase/dhtmlxcombo.css">
	<link rel="stylesheet" href="../../gridV3_5/dhtmlxGrid/codebase/skins/dhtmlxgrid_dhx_skyblue.css" >

	<link rel="stylesheet" href="../../gridV3_5/dhtmlxTree/codebase/dhtmlxtree.css" >

	<script src="../../gridV3_5/dhtmlxGrid/codebase/dhtmlxcommon.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/dhtmlxgrid.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/dhtmlxgridcell.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_selection.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_srnd.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_start.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_drag.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_filter.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_export.js"></script>
	<script src="../../gridV3_5/dhtmlxGrid/codebase/ext/dhtmlxgrid_nxml.js"></script>

	<script src="../../gridV3_5/dhtmlxTree/codebase/dhtmlxtree.js"></script>
	<script src="../../gridV3_5/dhtmlxTabbar/codebase/dhtmlxcommon.js"></script>
	<script src="../../gridV3_5/dhtmlxTabbar/codebase/dhtmlxtabbar.js"></script>
	<script src="../../gridV3_5/dhtmlxTabbar/codebase/dhtmlxtabbar_start.js"></script>

	<script src="../../gridV3_5/dhtmlxCombo/codebase/dhtmlxcombo.js"></script>
	<script src="../../gridV3_5/dhtmlxCombo/codebase/dhtmlxcommon.js"></script>

	<script src="../../jslib_fin/library.js"></script>
	<script src="../../jslib_fin/keyListener.js"></script>	
	<script src="../../jslib_fin/gridFunctions.js"></script>
	<script src="../js/queryrept_prmtl1_gen.js"></script>
	
<html>
  <body class="form_bgcolor" onLoad="doOnLoad_queryrept_prmtl1_gen()">
			<br><br>
				<table align="center">
					<tr>
						
						
					</tr>
				</table>
			<table border="1px">
						<tr bordercolor="#B1C3BE">
							<td>
							    <table align="center">
									<tr>
										<td><label id="lbl_prms"><b>Parameters</b></label></td>
										<td>
											<input type="hidden" id="qrpm_qryorrpt" name="qrpm_qryorrpt" >
											<input type="hidden" id="qrpm_prgid" name="qrpm_prgid" >
										</td>
										<td align="right">
	     										<input name="copy_row_prm" type="button" class="for_verylargebutton" id="copy_row_prm" value="Copy Row At End " onClick="copyValueAtEnd(queryrept_prmtl1_gen)">
											<input type="button" id="but_Add" name="but_Add" value="Add Row" onClick="AddRow1_queryrept_prmtl1_gen()" class="for_smallbutton">
										</td>	
									</tr>
									<tr bordercolor="#CCCCCC" >
										  <td height="25" colspan="10" class="for_tabledata_left">											
										    	<div id="queryrept_prmtl1_gen" name="queryrept_prmtl1_gen" height="200" width="950"></div>
										  </td>
								 	 </tr>
							    </table>
						    </td>
					  </tr>
		   </table>
	</body>
</html>  
