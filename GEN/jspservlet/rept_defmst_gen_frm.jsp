<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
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
	<script src="../js/rept_defmst_gen_frm.js"></script> 
<html>
<head>
<title>Report Definer ....</title>
</head>
    <body class ="form_bgcolor" onLoad = "doOnLoad()">
	   <form  method="post" action="../../jsplib_fin/saveData.jsp" id="rept_defmst_gen_frm" title ="Report Definer">
   <jsp:include page="../../jsplib_fin/header_frm.jsp"/>
   <center>
  <table class="for_tabledata_center">
    	<!--<tr class="for_tabledata_right">
		  <td class="for_tabledata_right">
					<label id="lbl_rcode">Module Name</label>
		  </td>
		  <td  class="for_tabledata_left">
    		  <input type="text" id="rdf_module" class="smallcodechar_property" name="rdf_module" onFocus="getcurobj(this)" onBlur="callValidate(this)" > 
			  <input type="text" id="rdf_desc1" class="nmordesc_property" onFocus="getcurobj(this)" onBlur="callValidate(this)">
		  </td>
		  </tr>-->
		   <tr>
			  <td class="for_tabledata_right">
					<label id="lbl_rcode">Report Code</label>			  </td>
			  <td class="for_tabledata_left">
				<input type="text" id="rdf_reportcode" class="largecodechar_property"  name="rdf_reportcode" onFocus="getcurobj(this)" onBlur="callValidate(this)" > 
				<input type="text" id="rdf_desc" name="rdf_desc"   class="nmordesc_property" onFocus="getcurobj(this)" onBlur="callValidate(this)" >
				 <input type="button" id="copy_other_report" class="for_verylargebutton" value="Copy Other Report Data" onClick="copy_other_report_fun()">			  </td>
      	</tr>
		<tr>
			  <td class="for_tabledata_right"><label id="lbl_ptitle">Report Title</label></td>
			  <td colspan="2" class="for_tabledata_left"><input type="text" id="rdf_title" name="rdf_title" class="nmordesc_property" onFocus="getcurobj(this)" onBlur="callValidate(this)" ></td>
		</tr>
		<tr>
			  <td  class="for_tabledata_right"><label id="lbl_fname">File Name</label></td>
			  <td class="for_tabledata_left" colspan="2"><input type="text" id="rdf_filename" name="rdf_filename" class="nmordesc_property" disabled ></td>
		</tr>
		<tr>
			   <td  class="for_tabledata_right">
			  <label id="lbl_psize">Preset Size</label></td>
			  <td class="for_tabledata_left" colspan="2">
				  <select name="select" id="rdf_papersize"  class="for_smallcodecharproperty" onFocus="getcurobj(this)" onBlur="callValidate(this)" >
						  <option value="A4">A4</option>            
						  <option value="Letter">Letter</option>
						  <option value="Legal">Legal</option>
						  <option value="Ledger">Ledger</option>
						  <option value="Custom">Custom</option>
				   </select>
				  <label id="lbl_pstyle">Orientation</label>
				 <select style="width:100px" name="select" id="rdf_paperstyle" class="smallcodechar_property"  onFocus="getcurobj(this)" onBlur="callValidate(this)">
						<option value="Portrait">Portrait</option>
						<option value="Landscape" selected>Landscape</option>
				  </select>			  </td>
		</tr> 
		<tr>
			  <td  class="for_tabledata_right"><label id="lbl_paperheight">Paper Height </label></td> 
			  <td class="for_tabledata_left" colspan="2"><input type="text"  class="qtynumber_property"  id="rdf_paperheight" name="textfield2" onFocus="getcurobj(this)" onBlur="callValidate(this)" >
			  <label id="lbl_paperwidth">&nbsp;&nbsp;Paper Width&nbsp;</label>  
				 
				  <input type="text"  align="right" class="qtynumber_property"  id="rdf_paperwidth"  onFocus="getcurobj(this)" onBlur="callValidate(this)" >			  </td>
		</tr>
		<tr> 
			  <td  class="for_tabledata_right">
				  <label id="lbl_rdf_leftmargin" align="right">Left Margin</label></td> 
			  <td class="for_tabledata_left" colspan="2">
				  <input type="text"  align="right" class="qtynumber_property" id="rdf_leftmargin" name="textfield" value="10" onFocus="getcurobj(this)" onBlur="callValidate(this)"> 
				  <label id="lbl_rdf_rightmargin">&nbsp;&nbsp;Right Margin&nbsp;</label>  
				  <input type="text"  align="right" class="qtynumber_property" id="rdf_rightmargin"  value="10" onFocus="getcurobj(this)" onBlur="callValidate(this)">			  </td>
		</tr>
		<tr>
			  <td  class="for_tabledata_right">
				  <label id="lbl_unit">Unit</label>			  </td>
			  <td class="for_tabledata_left" colspan="2">
				   <input type="text"  id="rdf_unit"  class="largecodechar_property" value = "pixel" name="textfield" onFocus="getcurobj(this)" onBlur="callValidate(this)" disabled >
				  <label id="lbl_rviewer" align="right">Report Viewer</label>
				  <select name="select" id="rdf_reportviewer" class="smallcodechar_property" onFocus="getcurobj(this)" onBlur="callValidate(this)" > 
						 <option value="pdf">pdf</option>
						 <option value="html">html</option>
				 </select>			  </td>
		 </tr>
		 <tr>
			  <td  class="for_tabledata_right"><label id="lbl_fontname" align="right">Font Name </label></td>
			  <td class="for_tabledata_left" colspan="2"><input type="text" class="largecodechar_property" id="rdf_fontname" name="textfield" value="Arial" onFocus="getcurobj(this)" onBlur="callValidate(this)" >
				  <label id="lbl_fontsize">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Font Size&nbsp;&nbsp;</label>
				  <input type="text"class="qtynumber_property" id="rdf_fontsize" name="rdf_fontsize" value="10" onFocus="getcurobj(this)" onBlur="callValidate(this)" >			  </td>
		</tr>   
		 <tr>
			  <td  class="for_tabledata_right">
				  <label id="lbl_rdf_procedure">Procedure</label>			  </td>
			  <td class="for_tabledata_left"><input type="text" id="rdf_procedure" name="rdf_procedure" class="nmordesc_property" onFocus="getcurobj(this)" onBlur="callValidate(this)" ></td>
		 </tr>
		<tr class="for_tabledata_left">
			   <td>
				<input name="rdf_entryby" type="hidden" id="rdf_entryby">
				<input name="rdf_entrydate" type="hidden" id="rdf_entrydate">                    
				<input name="rdf_authby" type="hidden" id="rdf_authby">                    
				<input name="rdf_authdate" type="hidden" id="rdf_authdate">
				<input name="rdf_entrystatus" type="hidden" id="rdf_entrystatus">
				<input name="module_name" type="hidden" id="module_name" value="<%=request.getParameter("module")%>">                   
				<input name="rdf_module" type="hidden" id="rdf_module" value="<%=request.getParameter("module")%>">		   </td>
	   </tr>
	 </table>
	 <table class="for_tabledata_center" border="1px" bordercolor="#B1C3BE">
	  <tr>
		  <td colspan="4">
			   <jsp:include page="queryrept_prmtl1_gen_frm.jsp" flush="true"/>
		  </td>
	  </tr>
	 <tr align="center">
		  <td>
			   <label id="lbl_query"><strong>Query</strong></label>
		  </td>
		  <td class="for_tabledata_right"><!-- class="for_tabledata_right" -->
			  <input name="add_row_query" type="button" class="for_largebutton" id="add_row_query" value="Add Row " onClick="addRowTailor(add_row_query)">
	    </td>
    </tr>
	<tr align="center"><td colspan="2" align="center">
	   <div id="rept_query_gen" align="center" name="rept_query_gen" height="150px" width="950px"></div>
	  </td>
   </tr>
     </table>
	  <table border="1px" bordercolor="#B1C3BE">
		  <tr>
			  <td>
			  <label id="lbl_bands"><b>Bands</b></label>
			  </td>
	
	    </tr>
				<tr><td colspan="4">
				   <div id="rept_bandmst_gen" align="center" name="rept_bandmst_gen" height="150px" width="600px">
				   </div>
			   </td>
		  </tr>
    </table>
	<table border="1px" bordercolor="#B1C3BE">
		<tr>
		  <td>
		  <label id="lbl_columns"><b>Column</b></label>
		  </td>
		  <td class="for_tabledata_right">
	     <input name="copy_row_column" type="button" class="for_verylargebutton" id="copy_row_column" value="Copy Row At End " onClick="copyValueAtEnd(rept_column_gen)">
	     <input name="add_row_column" type="button" class="for_largebutton" id="add_row_column" value="Add Row " onClick="addRowTailor(add_row_column)">
		 </td>
		</tr>
		<tr>
		  <td colspan="4"><div id="rept_column_gen" align="center" name="rept_column_gen" height="400px" width="950px">
		  </div>
		  </td>
	  </tr>
   </table>
        <table>
	  <tr>
	  <td>
  	  <input type="button" value="Generate And Save" id="genandsave" onClick="gen_and_save()" class="for_verylargebutton">
      </td>	   
	  </tr>
  	 </table>
	 <jsp:include page="../../jsplib_fin/footer_frm.jsp"/>
   	<table id="hidden_tab" name="hidden_tab">
	</table>
	  </center> 
</form>
</body>
</html>
